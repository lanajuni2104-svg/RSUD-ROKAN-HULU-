# Rapor Kinerja RS: BSC dan INM RSUD Rokan Hulu

Aplikasi web untuk menilai kinerja rumah sakit dengan Balanced Scorecard (BSC) dan 13 Indikator Nasional Mutu (INM, PMK 30/2022). Dibuat untuk mata kuliah Evaluasi Kinerja Rumah Sakit (SAR767), S1 Administrasi Rumah Sakit, Universitas Borneo Lestari.

**Penyusun:** Kelompok 10 (Rizqa Noor Hafizah, Muhammad Khalid Ramadan Irwanda, Maulana Prasateiyo)

> **Proyek mahasiswa.** Bukan aplikasi resmi RSUD Rokan Hulu maupun Kementerian Kesehatan.

## Isi aplikasi

| Halaman | Fungsi |
|---|---|
| Ringkasan | Rapor empat perspektif, nilai dengan dan tanpa simulasi, peta capaian INM 12 bulan, daftar prioritas |
| Keuangan, Pelanggan, Proses internal, Pembelajaran | Kartu indikator: rumus, target, realisasi, capaian, warna, sumber |
| Peta strategi | Hubungan sebab-akibat 16 KPI, setiap panah dijelaskan |
| Pohon KPI | Pendapatan dan BOR dipecah sampai unit penanggung jawab |
| INM wilayah medis (9), manajerial (4), dan gabungan (13) | Capaian, pencapaian, standar, warna, grafik, tafsiran otomatis |
| Tren bulanan | 45 bulan data INM, Januari 2023 – September 2026 |
| Pelaporan bulanan | Isi pembilang dan penyebut, status laporan, umpan balik triwulan |
| Inisiatif | Penyebab, tindakan, penanggung jawab, waktu, referensi |
| Panduan | Rumus dan uji hitungan terhadap contoh modul |
| Data dan sumber | Tautan dokumen, cadangan JSON, unduhan CSV |

## Menjalankan di komputer

Buka `index.html` dengan browser. Tidak perlu instalasi atau internet.

## Mengunggah ke GitHub

1. Buat repositori baru yang kosong di GitHub, tanpa README.
2. Buka terminal di folder ini, lalu jalankan:

```bash
git init
git add .
git commit -m "Aplikasi rapor kinerja RSUD Rokan Hulu"
git branch -M main
git remote add origin https://github.com/NAMA-ANDA/NAMA-REPO.git
git push -u origin main
```

Tanpa terminal: di halaman repositori, pilih **Add file > Upload files**, lalu seret semua isi folder ini. Berkas `.gitignore` boleh dilewati.

## Memasang di Netlify

1. Masuk ke Netlify, buka **Add new project**, lalu pilih **Import an existing project**.
2. Pilih GitHub, lalu pilih repositori ini.
3. Biarkan **Build command** kosong. Folder terbit (publish) sudah diatur di `netlify.toml`.
4. Pilih deploy. Setiap `git push` berikutnya memperbarui situs secara otomatis.

Panduan resmi: <https://docs.netlify.com/manage/projects/add-new-project/>

## Mencetak

Tekan **Cetak** (atau Ctrl+P), pilih kertas A4 tegak. Yang dicetak adalah halaman yang sedang dibuka. Untuk menyimpan sebagai PDF, pilih tujuan **Save as PDF**. Mode gelap otomatis dicetak terang.

## Penyimpanan data

Isian tersimpan di browser masing-masing (localStorage), bukan di server. Untuk membagikannya ke kelompok, buka **Data dan sumber**, unduh cadangan, lalu minta anggota lain memulihkannya.

## Mengubah data awal

Semua data awal ada di `index.html`, bagian **1. DATA**: `KPI`, `INM_PORTAL`, `KEPUASAN`, `PANAH`, `POHON`, dan `INISIATIF_AWAL`. Mesin skor ada di bagian **2. MESIN SKOR**.

## Cara hitung

- **Capaian BSC** (Modul Pertemuan 6): makin besar makin baik, makin kecil makin baik, atau dalam rentang. Dibatasi 0–120%.
- **Warna**: hijau ≥ 95%, kuning 85% sampai < 95%, merah < 85%.
- **INM** (Modul Pertemuan 10): capaian = pembilang ÷ penyebut; pencapaian = capaian ÷ target.
- **Penundaan operasi elektif** memakai rumus makin kecil makin baik.

## Data yang bukan realisasi asli

| Data | Keterangan |
|---|---|
| CRR 2023 (44,4%) dan 2024 (51%) | Estimasi: 100% − asumsi subsidi di RBA hlm. 14 dan 24 |
| Pendapatan terhadap target 2023 (103,2%) | Estimasi: pembandingnya prognosa 2023 perubahan di RBA hlm. 47 |
| Pelatihan ≥ 20 jam (52,3%), turnover (12,1%), semua tahun | Simulasi: data latihan RSUD "X" dari Modul Pertemuan 5 |
| Cakupan RME (90%), semua tahun | Simulasi: angka asumsi kelompok |
| BOR, AvLOS, TOI, BTO, NDR, GDR 2025–2026 | Simulasi: garis tren lurus dari data asli 2020–2024 |
| CRR, pendapatan, dan pertumbuhan 2025–2026 | Simulasi: pendapatan naik 5,1% dan belanja naik 3,5% per tahun (asumsi RBA hlm. 23) |
| Target pertumbuhan pendapatan (5,1%) | Usulan kelompok dari asumsi pertumbuhan pasar RBA hlm. 23 |

Tombol **Tampilkan data simulasi** menyembunyikan semua angka simulasi. Data INM tidak memakai simulasi. Kepuasan pasien Juni 2023 dan INM Oktober–Desember 2026 dibiarkan kosong.

**Mengganti simulasi dengan data resmi:** tulis angkanya di `nilai` pada KPI terkait di `index.html`, dengan `a:'asli'`. Simulasi untuk sel itu otomatis tidak dipakai.

Sumber lengkap dengan tautan ada di halaman **Data dan sumber**. Folder `data/` berisi data mentah beserta tautan sumbernya. Angka simulasi dipisah di `data/simulasi-bsc-2023-2025-2026.csv`.

## Lisensi huruf

Public Sans, SIL Open Font License 1.1.
