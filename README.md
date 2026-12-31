# Rapor Kinerja RS: BSC dan INM RSUD Rokan Hulu

Aplikasi web untuk menilai kinerja rumah sakit dengan Balanced Scorecard (BSC) dan 13 Indikator Nasional Mutu (INM, PMK 30/2022). Dibuat untuk mata kuliah Evaluasi Kinerja Rumah Sakit (SAR767), S1 Administrasi Rumah Sakit, Universitas Borneo Lestari.

**Penyusun:** Kelompok 10 (Rizqa Noor Hafizah, Muhammad Khalid Ramadan Irwanda, Maulana Prasateiyo)

> **Proyek mahasiswa.** Bukan aplikasi resmi RSUD Rokan Hulu maupun Kementerian Kesehatan.

## Isi aplikasi

| Halaman | Fungsi |
|---|---|
| Ringkasan | Rapor empat perspektif, nilai dengan dan tanpa simulasi, peta capaian INM 12 bulan, daftar prioritas |
| Perbandingan tahun | Nilai BSC, 19 KPI, dan 13 INM 2023–2026 berdampingan |
| Laporan lengkap | Rapor, KPI, INM, inisiatif, dan sumber dalam satu halaman siap cetak |
| Keuangan, Pelanggan, Proses internal, Pembelajaran | Kartu indikator: rumus, target, realisasi, capaian, warna, sumber |
| Semua KPI (19) | Tabel capaian seluruh KPI dengan polaritas, grafik, dan tafsiran |
| Peta strategi | Hubungan sebab-akibat 19 KPI, setiap panah dijelaskan |
| Pohon KPI | Pendapatan dan BOR dipecah sampai unit penanggung jawab |
| INM wilayah medis (9), manajerial (4), dan gabungan (13) | Capaian, pencapaian, standar, warna, grafik, tafsiran otomatis |
| Tren bulanan | 45 bulan data INM, Januari 2023 – September 2026 |
| Pelaporan bulanan | Isi pembilang dan penyebut, status laporan, umpan balik triwulan |
| Inisiatif | Penyebab, tindakan, penanggung jawab, waktu, referensi |
| Riwayat perubahan | Data yang diubah: siapa, kapan, sebelum dan sesudah, tombol batalkan |
| Uji data (23 indikator) | 10 KPI BSC dan 13 INM dari angka mentah, skor tiap perspektif dan skor total otomatis, tanpa mengubah data |
| Kalkulator KPI | Mencoba satu indikator dan melihat langkah hitungnya, tanpa mengubah data |
| Panduan | Rumus dan uji hitungan terhadap contoh modul |
| Data dan sumber | Tautan dokumen, cadangan JSON, unduhan CSV |

## Isi folder

| Bagian | Isi |
|---|---|
| `public/index.html` | Seluruh aplikasi dalam satu berkas |
| `public/data/` | Data mentah dan simulasi (CSV) |
| `netlify/functions/` | Penyimpanan bersama: membaca data, menyimpan perubahan, dan riwayat |
| `netlify/lib/toko.mjs` | Pemeriksaan isi dan pencatatan riwayat |
| `netlify.toml`, `package.json` | Pengaturan Netlify. Jangan dihapus |

## Menjalankan di komputer

Buka `public/index.html` dengan browser. Dalam cara ini aplikasi memakai **mode lokal**: perubahan hanya tersimpan di browser itu.

## Memasang di Netlify

Penyimpanan bersama hanya aktif bila situs dipasang **lewat GitHub**, karena Netlify perlu membangun folder `netlify/functions`.

1. Unggah semua isi folder ini ke repositori GitHub. `netlify.toml` harus terlihat di halaman depan repositori.
2. Di Netlify, impor repositori itu. Biarkan **Build command** kosong; folder terbit sudah diatur di `netlify.toml`.
3. Buka **Project configuration > Environment variables**, lalu tambahkan variabel `KODE_KELOMPOK`. Isinya kode rahasia minimal 8 karakter.
4. Jalankan deploy ulang agar kodenya terbaca: **Deploys > Trigger deploy**.

Jangan pernah menulis kodenya di berkas repositori ini.

## Data bersama dan riwayat

- **Melihat:** semua orang yang membuka situs melihat data terbaru. Halaman memeriksa perubahan setiap menit.
- **Mengubah:** perlu kode kelompok. Tekan **Masuk untuk mengubah**, pilih nama, lalu isi kode.
- **Riwayat perubahan:** mencatat siapa, kapan, dan nilai sebelum serta sesudahnya. Setiap perubahan bisa dibatalkan. Nama dipilih sendiri saat masuk, jadi tidak diverifikasi.
- **Dua orang mengubah data yang sama:** yang menyimpan belakangan diberi tahu dan melihat angka terbaru dulu.
- **Mengganti kode:** ubah `KODE_KELOMPOK` di Netlify, lalu deploy ulang.
- Data disimpan di Netlify Blobs dan tetap ada setelah deploy berikutnya. Unduh cadangan JSON secara berkala dari halaman **Data dan sumber**.

## Mencetak

Tekan **Cetak** (atau Ctrl+P), pilih kertas A4 tegak. Yang dicetak adalah halaman yang sedang dibuka. Untuk menyimpan sebagai PDF, pilih tujuan **Save as PDF**. Mode gelap otomatis dicetak terang.

## Mengubah data awal

Semua data awal ada di `public/index.html`, bagian **1. DATA**: `KPI`, `INM_PORTAL`, `KEPUASAN`, `PANAH`, `POHON`, dan `INISIATIF_AWAL`. Mesin skor ada di bagian **2. MESIN SKOR**.

## Cara hitung

- **Capaian BSC** (Modul Pertemuan 6): makin besar makin baik, makin kecil makin baik, atau dalam rentang. Dibatasi 0–120%.
- **Warna**: hijau ≥ 95%, kuning 85% sampai < 95%, merah < 85%.
- **INM** (Modul Pertemuan 10): capaian = pembilang ÷ penyebut; pencapaian = capaian ÷ target.
- **Penundaan operasi elektif** memakai rumus makin kecil makin baik.
- **POBO** = pendapatan layanan ÷ biaya operasional. **CRR** = pendapatan layanan ÷ total belanja termasuk investasi (materi Pertemuan 3).
- **Lama penagihan piutang** = piutang ÷ pendapatan × 360 hari (materi Pertemuan 3).
- **Nomor INM (M1–M13)** mengikuti urutan PMK 30/2022 Pasal 4 ayat (4). Modul Pertemuan 10 memakai nomor M4–M9 dengan urutan berbeda.
- **Kode KPI yang tampil** (K1 POBO, K2 piutang, K3 CRR, K4, K5) berbeda dari `id` di kode program. `id` adalah kunci data di server, jadi jangan diubah.

## Data yang bukan realisasi asli

| Data | Keterangan |
|---|---|
| CRR 2023 (44,4%) dan 2024 (51%) | Estimasi: 100% − asumsi subsidi di RBA hlm. 14 dan 24 |
| POBO 2024 (52,07%) | Estimasi dari RBA 2024: Rp38 miliar ÷ (Rp74,51 miliar − belanja modal BLUD Rp1,53 miliar) |
| Pendapatan terhadap target 2023 (103,2%) | Estimasi: pembandingnya prognosa 2023 perubahan di RBA hlm. 47 |
| Pelatihan ≥ 20 jam (52,3%), turnover (12,1%), semua tahun | Simulasi: data latihan RSUD "X" dari Modul Pertemuan 5 |
| Lama penagihan piutang (66 hari) dan jam pelatihan (14 jam), semua tahun | Simulasi: data latihan RSUD "X" dari Modul Pertemuan 6 dan 5 |
| POBO 2023, 2025, dan 2026 | Simulasi: mengikuti CRR tahun itu dengan perbandingan 2024 |
| Cakupan RME (90%), semua tahun | Simulasi: angka asumsi kelompok |
| BOR, AvLOS, TOI, BTO, NDR, GDR 2025–2026 | Simulasi: garis tren lurus dari data asli 2020–2024 |
| CRR, pendapatan, dan pertumbuhan 2025–2026 | Simulasi: pendapatan naik 5,1% dan belanja naik 3,5% per tahun (asumsi RBA hlm. 23) |
| Target pertumbuhan pendapatan (5,1%) | Usulan kelompok dari asumsi pertumbuhan pasar RBA hlm. 23 |

Tombol **Tampilkan data simulasi** menyembunyikan semua angka simulasi. Data INM tidak memakai simulasi. Kepuasan pasien Juni 2023 dan INM Oktober–Desember 2026 dibiarkan kosong.

**Mengganti simulasi dengan data resmi:** tulis angkanya di `nilai` pada KPI terkait di `public/index.html`, dengan `a:'asli'`. Simulasi untuk sel itu otomatis tidak dipakai.

Sumber lengkap dengan tautan ada di halaman **Data dan sumber**. Folder `public/data/` berisi data mentah beserta tautan sumbernya. Angka simulasi dipisah di `public/data/simulasi-bsc-2023-2025-2026.csv`.

## Lisensi huruf

Public Sans, SIL Open Font License 1.1.
