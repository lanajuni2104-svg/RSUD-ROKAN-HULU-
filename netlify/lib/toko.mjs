/* Penyimpanan bersama. Satu dokumen berisi data yang diubah dan catatan perubahannya,
   sehingga data dan riwayat selalu tersimpan bersamaan. */
import { getStore } from '@netlify/blobs';
import { createHash, timingSafeEqual } from 'node:crypto';

const KUNCI = 'utama';
export const MAKS_RIWAYAT = 2000;
const TAHUN = ['2023', '2024', '2025', '2026'];
const KPI = ['K1', 'K2', 'K3', 'K4', 'K5', 'I1', 'I2', 'I3', 'I4', 'I5', 'I6', 'L1', 'L2', 'L3', 'L5'];   // KPI lain mengikuti data INM
const INM = ['tangan', 'apd', 'identitas', 'jatuh', 'sc', 'visite', 'lab', 'fornas', 'cp', 'tunggu', 'tunda', 'komplain', 'kepuasan'];
const ASAL = ['asli', 'estimasi', 'simulasi', 'input'];
const STATUS = ['Belum mulai', 'Berjalan', 'Selesai'];

export const kosong = () => ({ rev: 0, diubah: null, kpi: {}, inm: {}, aksi: {}, meta: {}, riwayat: [] });
const toko = () => getStore({ name: 'rapor-kinerja', consistency: 'strong' });

export async function baca() {
  const h = await toko().getWithMetadata(KUNCI, { type: 'json', consistency: 'strong' });
  return h && h.data ? { data: { ...kosong(), ...h.data }, etag: h.etag } : { data: kosong(), etag: null };
}
export async function tulis(data, etag) {
  const { modified } = await toko().setJSON(KUNCI, data, etag ? { onlyIfMatch: etag } : { onlyIfNew: true });
  return modified;
}
export const jawab = (isi, status = 200) => new Response(isi === null ? null : JSON.stringify(isi), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const sidik = t => createHash('sha256').update(String(t)).digest();
export const kodeCocok = (a, b) => timingSafeEqual(sidik(a), sidik(b));

/* ---------- Pemeriksaan isi ---------- */
export class Tolak extends Error {}
const objek = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const angka = (x, min = -1e15, maks = 1e15) => { if (typeof x !== 'number' || !Number.isFinite(x) || x < min || x > maks) throw new Tolak('Ada angka yang tidak wajar.'); return x; };
export const teks = (x, maks) => String(x ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, maks);

function periksaKpi(kunci, q) {
  const [id, th] = kunci.split('|');
  if (!KPI.includes(id) || !TAHUN.includes(th)) throw new Tolak('KPI atau tahun tidak dikenal.');
  if (q === null) return null;
  if (!objek(q)) throw new Tolak('Isi KPI tidak lengkap.');
  let komp = null;
  if (objek(q.komp)) { komp = {}; for (const [k, v] of Object.entries(q.komp).slice(0, 6)) { if (!/^[a-z]{2,12}$/.test(k)) throw new Tolak('Komponen KPI tidak dikenal.'); komp[k] = angka(v, 0); } }
  const v = q.v == null ? null : angka(q.v);
  if (v === null && !komp) throw new Tolak('Nilai KPI kosong.');
  if (v !== null && v < 0 && id !== 'K3') throw new Tolak('Nilai tidak boleh negatif.');
  if (v !== null && v > 100 && (id === 'L1' || id === 'L3')) throw new Tolak('Nilai tidak boleh lebih dari 100%.');
  return { v, komp, a: ASAL.includes(q.a) ? q.a : 'input', c: teks(q.c, 500) };
}
function periksaInm(kunci, q) {
  const [th, b] = kunci.split('-');
  if (!TAHUN.includes(th) || !/^([1-9]|1[0-2])$/.test(b || '')) throw new Tolak('Bulan INM tidak dikenal.');
  if (q === null) return null;
  if (!objek(q) || !objek(q.val)) throw new Tolak('Isi INM tidak lengkap.');
  const val = {};
  for (const [k, s] of Object.entries(q.val)) {
    if (!INM.includes(k) || !objek(s)) throw new Tolak('Indikator INM tidak dikenal.');
    const n = s.n == null ? null : angka(s.n, 0), d = s.d == null ? null : angka(s.d, 0);
    if (n !== null && d !== null && n > d) throw new Tolak('Pembilang tidak boleh melebihi penyebut.');
    val[k] = { v: angka(s.v, 0, 100), n, d };
  }
  if (!Object.keys(val).length) throw new Tolak('Isi minimal satu indikator.');
  return { kirim: !!q.kirim, val };
}
function periksaAksi(kunci, q) {
  if (!/^[\w-]{1,40}$/.test(kunci) || kunci === '__proto__') throw new Tolak('Inisiatif tidak dikenal.');
  if (q === null) return null;
  if (!objek(q)) throw new Tolak('Isi inisiatif tidak lengkap.');
  if (q.hapus) return { hapus: true };
  const jenis = q.jenis === 'inm' ? 'inm' : 'kpi', ref = teks(q.ref, 12);
  if (jenis === 'inm' ? !INM.includes(ref) : !/^[KCIL][1-6]$/.test(ref)) throw new Tolak('Indikator inisiatif tidak dikenal.');
  if (!TAHUN.includes(String(q.tahun))) throw new Tolak('Tahun inisiatif tidak dikenal.');
  const aksi = teks(q.aksi, 600); if (!aksi) throw new Tolak('Inisiatif belum diisi.');
  const url = teks(q.url, 400);
  return { id: kunci, tahun: Number(q.tahun), jenis, ref, sebab: teks(q.sebab, 600), bukti: q.bukti === 'dokumen' ? 'dokumen' : 'dugaan', aksi, pj: teks(q.pj, 200), waktu: teks(q.waktu, 100),
    status: STATUS.includes(q.status) ? q.status : STATUS[0], pustaka: teks(q.pustaka, 600), url: /^https?:\/\//i.test(url) ? url : '' };
}
const PERIKSA = { kpi: periksaKpi, inm: periksaInm, aksi: periksaAksi };

/* Bentuk teks dengan urutan kunci tetap, untuk membandingkan dua nilai */
export const baku = x => JSON.stringify(x, (_, v) => objek(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v);

/* Menerapkan daftar perubahan. Mengembalikan data baru, atau tabrakan bila ada yang lebih dulu mengubah. */
export function terapkan(lama, ops, oleh, waktu) {
  const data = structuredClone(lama); let n = 0;
  for (const op of ops) {
    if (!objek(op) || !Object.hasOwn(PERIKSA, op.jenis)) throw new Tolak('Jenis perubahan tidak dikenal.');
    const kunci = String(op.kunci ?? ''), ke = PERIKSA[op.jenis](kunci, op.nilai ?? null);
    const wadah = data[op.jenis], dari = Object.hasOwn(wadah, kunci) ? wadah[kunci] : null, m = `${op.jenis}:${kunci}`;
    if ('lihat' in op && baku(op.lihat ?? null) !== baku(dari)) return { tabrakan: data.meta[m] || null, kunci: m };
    if (baku(dari) === baku(ke)) continue;
    if (ke === null) delete wadah[kunci]; else wadah[kunci] = ke;
    data.meta[m] = { oleh, waktu };
    data.riwayat.push({ id: `${data.rev + 1}.${++n}`, waktu, oleh, jenis: op.jenis, kunci, dari, ke });
  }
  if (n) { data.rev += 1; data.diubah = { oleh, waktu }; if (data.riwayat.length > MAKS_RIWAYAT) data.riwayat = data.riwayat.slice(-MAKS_RIWAYAT); }
  return { data, n };
}
export const tanpaRiwayat = ({ riwayat, ...d }) => ({ ...d, jumlahRiwayat: riwayat.length });
