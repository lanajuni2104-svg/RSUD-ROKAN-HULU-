/* POST /api/ubah  menyimpan perubahan. Butuh header x-kode yang sama dengan variabel KODE_KELOMPOK di Netlify. */
import { Tolak, baca, jawab, kodeCocok, tanpaRiwayat, teks, terapkan, tulis } from '../lib/toko.mjs';

const MIN_KODE = 8, MAKS_UKURAN = 1_000_000;

export default async req => {
  try {
    const kode = (process.env.KODE_KELOMPOK || '').trim();
    if (kode.length < MIN_KODE) return jawab({ sebab: 'atur', galat: `Kode kelompok belum diatur di Netlify (variabel KODE_KELOMPOK, minimal ${MIN_KODE} karakter).` }, 503);
    if (!kodeCocok(req.headers.get('x-kode') || '', encodeURIComponent(kode))) return jawab({ sebab: 'kode', galat: 'Kode kelompok salah.' }, 401);
    const mentah = await req.text();
    if (mentah.length > MAKS_UKURAN) return jawab({ galat: 'Data terlalu besar.' }, 413);
    let isi; try { isi = JSON.parse(mentah); } catch { return jawab({ galat: 'Data tidak terbaca.' }, 400); }
    if (isi && isi.cek) return jawab({ ok: true });
    const oleh = teks(isi && isi.oleh, 60);
    if (oleh.length < 2) return jawab({ galat: 'Isi nama Anda.' }, 400);
    if (!Array.isArray(isi.ops) || !isi.ops.length || isi.ops.length > 500) return jawab({ galat: 'Tidak ada perubahan yang bisa disimpan.' }, 400);

    /* Bila dua orang menyimpan bersamaan, baca ulang lalu coba lagi agar tidak saling menimpa */
    for (let i = 0; i < 10; i++) {
      const { data, etag } = await baca(), h = terapkan(data, isi.ops, oleh, new Date().toISOString());
      if (!h.data) return jawab({ sebab: 'tabrakan', galat: 'Data ini baru saja diubah orang lain.', oleh: h.tabrakan && h.tabrakan.oleh, waktu: h.tabrakan && h.tabrakan.waktu, data: tanpaRiwayat(data) }, 409);
      if (!h.n || await tulis(h.data, etag)) return jawab({ n: h.n, data: tanpaRiwayat(h.data) });
      await new Promise(r => setTimeout(r, 40 + Math.random() * 120 * (i + 1)));
    }
    return jawab({ galat: 'Server sedang sibuk. Coba simpan lagi.' }, 503);
  } catch (e) {
    if (e instanceof Tolak) return jawab({ galat: e.message }, 400);
    console.error(e);
    return jawab({ galat: 'Penyimpanan sedang bermasalah. Coba lagi sebentar.' }, 500);
  }
};
export const config = { path: '/api/ubah', method: 'POST', rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
