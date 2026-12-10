# Log Prompt AI & Perbaikan Manual — JatahKu (Modul 7–8)

Catatan prompt yang dipakai saat membangun prototipe web dari desain Figma Modul 5, beserta bagian hasil AI yang disesuaikan secara manual.

## 1. Design tokens & komponen dasar (css/style.css)
- Tool: Claude
- Prompt: "Buatkan style.css dari design tokens PRD Bagian 3.2 dan 5 komponen reusable di Bagian 3.3, pakai BEM dan responsif."
- Perbaikan manual: -

## 2. Home Page (index.html)
- Tool: Claude + Figma
- Prompt: "Buatkan index.html dari frame Home Page di Figma, pakai style.css yang sudah ada, dan buat responsif."
- Perbaikan manual: -

## 3. Login Page + Error Page (pages/login.html, js/storage.js, js/main.js)
- Tool: Claude + Figma
- Prompt: "Buatkan halaman Login dari frame Login Page dan Error Page di Figma. Error Page dijadikan state validasi form, dan data akun disimpan di localStorage."
- Perbaikan manual:
  - Teks "Not registered?" di Figma berwarna putih (tidak terlihat), diubah jadi abu-abu.
  - "Forget Password?" di Error Page diseragamkan jadi "Forgot Password?".
  - Ditambah akun demo (admin / admin123) supaya prototipe bisa dicoba tanpa daftar.

## 4. Register Page (pages/register.html)
- Tool: Claude + Figma
- Prompt: "Buatkan halaman Register dari frame Register Page di Figma, dengan validasi form dan simpan akun ke localStorage."
- Perbaikan manual:
  - Checkbox di Figma berwarna hitam penuh walau belum dicentang. Diubah jadi kotak putih bergaris hitam, lalu berubah hitam dengan tanda centang saat dipilih, supaya jelas bedanya.

## 5. Beranda + menu hamburger (pages/beranda.html)
- Tool: Claude + Figma
- Prompt: "Buatkan halaman Beranda dari frame 01 - Beranda JatahKu di Figma. Tampilkan nama user dan ringkasan saldo dari localStorage, tambahkan menu hamburger untuk mobile dan tombol Logout."
- Perbaikan manual:
  - Teks "User" diganti nama akun yang sedang login.
  - "Jatah bulan ini" ditambah nominal jatahnya supaya informatif.
  - Figma tidak punya versi mobile, jadi menu hamburger dirancang sendiri dengan warna dan font yang sama.
  - Akun demo diberi 3 pengeluaran contoh supaya Beranda tidak kosong saat dicoba.

## 6. Catat + Riwayat Pengeluaran (pages/catat.html, pages/riwayat.html)
- Tool: Claude + Figma
- Prompt: "Buatkan halaman Catat Pengeluaran dan Riwayat Pengeluaran dari Figma. Form Catat divalidasi dan disimpan ke localStorage, Riwayat menampilkan daftar dan ringkasan dari data, dan kolom pencarian bisa menyaring daftar."
- Perbaikan manual:
  - Kolom tanggal otomatis terisi tanggal hari ini (date picker bawaan browser tidak bisa menampilkan teks "Pilih tanggal").
  - Ditambah pesan error per kolom berwarna amber, karena di Figma belum ada state error untuk form ini.
  - Di frame Riwayat ada kotak putih nyasar di belakang daftar transaksi, tidak ikut dibuat.
  - Kartu transaksi ditambah nama kategori di sebelah tanggal, dan pencarian bisa mencari nama atau kategori.

## 7. Detail + Edit + Konfirmasi Hapus (pages/detail.html, pages/edit.html)
- Tool: Claude + Figma
- Prompt: "Buatkan halaman Detail dan Edit Pengeluaran dari Figma. Frame 06 - Konfirmasi Hapus dijadikan pop-up modal di halaman Detail. Data diambil dan diubah lewat localStorage."
- Perbaikan manual:
  - Frame 06 - Konfirmasi Hapus dijadikan pop-up modal (bukan halaman terpisah). Modal bisa ditutup dengan tombol Batal, tombol Esc, atau klik area gelap.
  - Di halaman Edit, kolom Jumlah memakai input angka (tanpa format Rp) supaya bisa diketik, dan gaya border kolom Kategori disamakan dengan kolom lain.
  - Ditambah pesan "Pengeluaran tidak ditemukan" kalau data sudah dihapus.

## 8. Atur Limit + Profile (pages/atur-limit.html, pages/profile.html)
- Tool: Claude + Figma
- Prompt: "Buatkan halaman Atur Limit dan Profile dari Figma. Limit disimpan per bulan di localStorage dan memengaruhi Sisa Saldo, nama di Profile bisa diubah."
- Perbaikan manual:
  - Judul di Figma "Catat  Nominal Limit" punya spasi dobel, dirapikan.
  - "Pilih Bulan" memakai input bulan bawaan browser, otomatis terisi bulan ini, dan ditambah info limit yang sudah tersimpan.
  - Konten halaman Profile di Figma agak geser ke kiri, di kode dibuat tepat di tengah.
  - Ditambah teks bantuan bahwa nama user juga dipakai untuk login.

---

# Modul 8 — Data Dinamis & Logika Aplikasi

Dikerjakan di branch `feat/dynamic-data`, lalu digabung ke `main` lewat Pull Request.

## 1. Pasang Vite & siapkan .env (package.json, vite.config.js, .env.example, .gitignore, js/main.js, js/storage.js, semua file HTML)
- Tool: Claude
- Prompt: "Pertahankan seluruh class styling di css/style.css dan struktur HTML yang sudah ada. Pasang Vite di proyek HTML/CSS/JS biasa ini tanpa mengubah tampilan: buat package.json dengan script dev, build, preview; buat vite.config.js multi-page untuk index.html dan 9 file di pages/; ubah storage.js jadi ES module yang di-import main.js; tambahkan .env.local dan dist/ ke .gitignore dan buat .env.example. Jangan ubah logika lain dulu, data tetap di localStorage."
- Perbaikan manual: -

## 2. Data dari Supabase (js/supabase.js, js/storage.js, js/main.js)
- Tool: Claude
- Prompt: "Pertahankan seluruh class styling yang sudah ada. Pindahkan data pengeluaran dan limit bulanan dari localStorage ke Supabase (tabel transactions dan limits). Koneksi dibaca dari .env.local lewat import.meta.env dan dipisah di js/supabase.js. Login tetap pakai localStorage."
- Perbaikan manual:
  - Data contoh otomatis (`prepareDemoData`) dihapus, karena akan tersimpan dobel setiap akun demo dibuka di browser baru. Data contoh diganti 5 baris awal yang diisi lewat SQL Editor Supabase.
  - Id yang bukan UUID (misalnya alamat `detail.html?id=abc`) langsung dianggap "tidak ditemukan" tanpa bertanya ke server.

## 3. Filter kategori + Reset (pages/riwayat.html, js/main.js, css/style.css)
- Tool: Claude
- Prompt: "Pertahankan seluruh class styling yang sudah ada. Tambahkan tombol filter kategori di halaman Riwayat yang bisa digabung dengan pencarian, dan empty state dengan tombol Reset kalau hasilnya kosong. Di HP tombol filter harus bisa digeser ke samping."
- Perbaikan manual:
  - Di desktop tombol filter dibuat turun ke baris baru, di HP digeser ke samping supaya tidak memakan tempat.

## 4. Skeleton loading & error state (js/main.js, css/style.css)
- Tool: Claude
- Prompt: "Tambahkan skeleton loading berdenyut di Riwayat, Beranda, Detail, Edit, dan Atur Limit selama data dimuat. Kalau data gagal diambil, tangani dengan try/catch dan tampilkan pesan 'Gagal memuat data' dengan tombol 'Coba lagi', bukan layar kosong."
- Perbaikan manual:
  - Skeleton di halaman Detail awalnya kotak kecil, dilebarkan selebar kotak isian supaya mirip tampilan aslinya.
  - Mengetik di kolom cari saat data masih dimuat tidak lagi menimpa skeleton atau pesan error.

## 5. Toast & tombol terkunci (js/toast.js, js/main.js, css/style.css)
- Tool: Claude
- Prompt: "Ganti banner notifikasi hijau dengan toast yang muncul sebentar lalu hilang. Saat form dikirim, kunci tombolnya dan ubah jadi 'Menyimpan...'. Kalau gagal, tampilkan toast merah dan jangan hapus isian form."
- Perbaikan manual:
  - Sonner/Hot-Toast di brief khusus React, jadi toast dibuat sendiri dengan JavaScript biasa dan warna dari design tokens.
  - Toast diletakkan di bawah header (bukan di bawah layar) supaya tidak menutupi tombol Simpan di HP.

## 6. Validasi nominal & sanitasi nama (js/main.js, js/storage.js)
- Tool: Claude
- Prompt: "Pastikan nominal pengeluaran dan limit harus angka bulat 1 sampai 1.000.000.000, dan bersihkan spasi berlebih di nama pengeluaran sebelum disimpan."
- Perbaikan manual:
  - Ditemukan saat mengetes: nominal 2,5 dan 1e3 masih lolos karena form memakai `novalidate`, jadi pengecekan ditambahkan di JavaScript.

