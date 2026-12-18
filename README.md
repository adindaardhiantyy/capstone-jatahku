# JatahKu — Capstone Project Web UI/UX Developer

JatahKu adalah aplikasi web manajemen keuangan pribadi yang membantu pengguna mengatur jatah bulanan, mengontrol batas (limit) pengeluaran, dan memantau riwayat transaksi secara real-time.

Repositori ini berisi aplikasi web JatahKu yang dibangun dari desain Figma Modul 5. Di **Modul 7** aplikasi dibuat sebagai prototipe interaktif, lalu di **Modul 8** dikembangkan menjadi aplikasi dua arah: data diambil dan disimpan di database **Supabase**, dengan pencarian, filter, validasi form, dan respons visual saat loading, kosong, atau gagal. Di **Modul 9** web live diuji ke pengguna nyata dengan **Microsoft Clarity**, lalu tiga masalah terpenting diperbaiki lewat Pull Request.

## Tautan Penting

| | Tautan |
|---|---|
| **Web live (Vercel)** | https://capstone-jatahku.vercel.app/ |
| Repositori GitHub | https://github.com/adindaardhiantyy/capstone-jatahku |
| GitHub Issues Modul 9 | [#4](https://github.com/adindaardhiantyy/capstone-jatahku/issues/4), [#5](https://github.com/adindaardhiantyy/capstone-jatahku/issues/5), [#6](https://github.com/adindaardhiantyy/capstone-jatahku/issues/6) |
| Pull Request Modul 9 | [#7 — perbaikan hasil usability testing](https://github.com/adindaardhiantyy/capstone-jatahku/pull/7) |
| Dokumentasi Modul 9 (PDF) | [docs/Dokumentasi_Modul9_Kelompok8_JatahKu.pdf](docs/Dokumentasi_Modul9_Kelompok8_JatahKu.pdf) |
| Pull Request Modul 8 | [#3 — data dinamis, filter, form, dan UX states](https://github.com/adindaardhiantyy/capstone-jatahku/pull/3) |
| Desain Figma (Modul 5) | [Tugas4_Kelompok8_JatahKu](https://www.figma.com/design/HeYj5b4cEEOVHmXkCbNsgl/Tugas4_Kelompok8_JatahKu?node-id=0-1) |
| PRD | [PRD.md](PRD.md) |
| Dokumentasi Modul 8 (PDF) | [docs/Dokumentasi_Modul8_Kelompok8_JatahKu.pdf](docs/Dokumentasi_Modul8_Kelompok8_JatahKu.pdf) |
| Log prompt AI lengkap | [docs/prompt-log.md](docs/prompt-log.md) |

**Akun demo:** username `admin`, password `admin123`.

## Profil Kelompok & Pembagian Peran

- **Nama Tim:** Kelompok 8
- **Kelas / Program:** Web UI/UX Developer — Studi Independen

| Anggota | Peran / Jobdesk | Akun GitHub |
|---|---|---|
| Adinda Dewi Ardhianti | PIC 1 - Repo Maintainer & Scope Author | @adindaardhiantyy |
| Fadhillah Rizqia Arfin | PIC 2 - Tech Lead & Documentation | @Fadhillahrizqia |

## Modul 9 — Usability Testing & Sprint Perbaikan

JatahKu diuji ke **4 penguji di luar Kelompok 8** pada 17–18 Desember 2026, dan sesi **3 penguji terekam** Microsoft Clarity. Tiga masalah terpenting dicatat sebagai GitHub Issues [#4](https://github.com/adindaardhiantyy/capstone-jatahku/issues/4), [#5](https://github.com/adindaardhiantyy/capstone-jatahku/issues/5), dan [#6](https://github.com/adindaardhiantyy/capstone-jatahku/issues/6), lalu diperbaiki lewat [Pull Request #7](https://github.com/adindaardhiantyy/capstone-jatahku/pull/7) dari branch `fix/usability-iteration`.

### 1. Tracker: Microsoft Clarity

- Script Clarity dipasang di `js/main.js`, jadi ikut termuat di semua 10 halaman web live.
- Clarity merekam klik, scroll, dan perpindahan halaman, lalu menandai *dead click* dan *quick back*. Clarity tidak merekam suara.

![Dashboard Microsoft Clarity JatahKu](docs/modul9/clarity-dashboard.png)

*Dashboard Clarity untuk 3 hari terakhir, diambil 18 Desember 2026 siang: 16 sesi dari 14 pengguna, dead click 6,25% (1 sesi), quick back 31,25% (5 sesi), dan rage click 0%. Angka ini juga mencakup sesi selain penguji, misalnya sesi tim sendiri.*

### 2. Skenario Tugas

Penguji membuka web live sendiri tanpa didampingi dan tanpa diberi tahu letak tombolnya. Setiap tugas dibaca dari Google Form, dan setelah selesai penguji langsung mengisi hasil, jawaban, skor SEQ, dan alasannya di form yang sama. Semua penguji memakai akun demo `admin`.

| Tugas | Jenis | Perintah ke penguji | Dianggap berhasil jika |
|---|---|---|---|
| 1 | Eksplorasi & Pencarian | "Cari pengeluaran yang bernama ojek, lalu tulis nominal dan tanggalnya." | Menemukan *Ojek ke kampus* Rp15.000 |
| 2 | Interaksi Detail / Filter | "Ubah batas pengeluaran bulan ini menjadi Rp3.000.000, lalu lihat berapa sisa saldomu." | Limit tersimpan Rp3.000.000 dan Sisa Saldo terbaca |
| 3 | Input Formulir Utama | "Catat pengeluaran baru: Kopi susu, Rp18.000, kategori Makanan, tanggal hari ini. Lanjutkan sampai kamu yakin datanya tersimpan." | Muncul notifikasi "Pengeluaran berhasil disimpan." dan data tampil di Riwayat |

### 3. Profil Penguji

| Kode | Nama panggilan | Usia | Status | Kebiasaan mencatat pengeluaran | Perangkat | Rekaman Clarity |
|---|---|---|---|---|---|---|
| P1 | Dimas | 21–23 | Mahasiswa | Pernah mencoba, tidak rutin | Laptop/PC | Tidak terekam |
| P2 | J | 24–30 | Lainnya | Belum pernah | HP Android | 18 Des, 12.22, durasi 4:42 |
| P3 | Satria | Di atas 30 | Pekerja | Belum pernah | HP Android | 18 Des, 12.33, durasi 6:50 |
| P4 | Syahrul | 21–23 | Mahasiswa | Kadang-kadang | HP Android (tercatat PC di Clarity) | 18 Des, 16.17, durasi 9:02 |

### 4. Hasil Metrik

| Tugas | Keberhasilan | Rata-rata waktu | Rata-rata SEQ (1–7) |
|---|---|---|---|
| 1. Cari ojek | 50% | 16,7 detik | 5,75 |
| 2. Ubah limit | 50% | 61 detik | 7,00 |
| 3. Catat kopi susu | 83,3% | 33,3 detik | 7,00 |

Rincian per penguji, dengan format *status · waktu · SEQ*:

| Penguji | Tugas 1 | Tugas 2 | Tugas 3 |
|---|---|---|---|
| P1 Dimas | – · – · 5 | – · – · 7 | – · – · 7 |
| P2 J | 100% · 11 dtk · 7 | 50% · 56 dtk · 7 | 100% · 25 dtk · 7 |
| P3 Satria | 50% · 14 dtk · **4** | 50% · 25 dtk · 7 | 100% · 23 dtk · 7 |
| P4 Syahrul | 0% · 25 dtk · 7 | 50% · 102 dtk · 7 | 50% · 52 dtk · 7 |

**Cara menghitung**

- **Status** dinilai dari rekaman Clarity, bukan dari jawaban penguji: 100% jika berhasil mulus, 50% jika sempat nyasar, dan 0% jika gagal.
- **Waktu** diambil dari panel Events Clarity. Hitungan dimulai saat penguji kembali ke JatahKu setelah membaca tugas (*Page visible*) dan berhenti saat penguji terakhir kali pindah ke form sebelum tugas berikutnya (*Page hidden*).
- **SEQ** diambil dari Google Form. Rata-rata SEQ memakai 4 penguji, sedangkan keberhasilan dan waktu memakai 3 penguji yang terekam.

**Alasan skor rendah dan komentar penguji**

| Penguji | Tugas | SEQ | Alasan / komentar (kata-kata penguji) |
|---|---|---|---|
| Satria | 1 | **4** | "Yaitu di web ada langsung menu buat riwayat cari nya, cuman harus dicari lewat riwayat pengeluaran dulu baru menu cari ada" |
| Satria | Bagian paling membingungkan | – | "Bagian cari karena harus lewat riwayat, jadi sempet check satu satu dulu" |
| Dimas | 1 | 5 | "UI dan alur UX nya Clanky tapi cukup mudah di gunakan" |
| Dimas | Saran | – | Beranda setelah login masih terasa seperti halaman promosi (tombol Mulai Sekarang dan penjelasan fitur), dan tombol Logout terlalu besar |

Tugas 2 diberi SEQ 7 oleh semua penguji, tetapi rekaman Clarity menunjukkan tidak ada satu pun yang lancar. Selisih antara rasa mudah dan perilaku sebenarnya ini menjadi alasan keberhasilan dinilai dari rekaman.

### 5. Audit Temuan & GitHub Issues

| Issue | Label | Masalah | Bukti utama dari Clarity |
|---|---|---|---|
| [#4](https://github.com/adindaardhiantyy/capstone-jatahku/issues/4) | 🔴 `kritis/mayor` | Jalan ke Riwayat dan Atur Limit dari Beranda tidak jelas, penguji salah masuk ke Catat | Satria membuka Catat dulu di Tugas 1 (00:23) dan Tugas 2 (02:26). Syahrul gagal Tugas 1 karena membuat pengeluaran baru, bukan mencari. Satria memberi SEQ 4 |
| [#5](https://github.com/adindaardhiantyy/capstone-jatahku/issues/5) | 🟡 `minor` | Data pengeluaran bisa tersimpan dobel setelah menekan tombol Back browser | Syahrul menyimpan Kopi Susu di 03:37, kembali ke form lewat Back, lalu menyimpan lagi di 03:55 |
| [#6](https://github.com/adindaardhiantyy/capstone-jatahku/issues/6) | 🟡 `minor` | Kotak Sisa Saldo terlihat bisa diklik, tetapi tidak bisa dipakai untuk mengubah limit | J dua kali mengalami dead click di kotak Sisa Saldo halaman Riwayat (02:08–02:09). Syahrul juga dead click di Beranda (02:39) |

Klasifikasi mengikuti brief: 🔴 jika tugas gagal atau SEQ ≤ 4, 🟡 jika penguji bingung sebentar tetapi tugas tetap selesai, dan ⚪ untuk masalah visual kecil. Masukan Dimas tentang tampilan Beranda (⚪ kosmetik), serta permintaan fitur dari J (perbandingan pengeluaran bulanan dan tahunan) dan Satria (limit otomatis untuk bulan berikutnya), dicatat untuk iterasi berikutnya.

### 6. Sprint Perbaikan via Pull Request

Perbaikan kode dikerjakan dengan bantuan asisten AI (Claude) di branch `fix/usability-iteration`, satu commit per Issue. Warna, font, dan komponen tetap memakai design token dan class yang sudah ada.

| Issue | Perbaikan | File |
|---|---|---|
| #4 | Tombol pintas **Lihat Riwayat** dan **Atur Limit** di bawah tombol Catat Pengeluaran di Beranda, di HP maupun desktop | `pages/beranda.html`, `css/style.css` |
| #5 | Setelah menyimpan, mengedit, atau menghapus, halaman berpindah dengan `window.location.replace()`, jadi tombol Back tidak membuka lagi form yang sudah terkirim | `js/main.js` |
| #6 | Kotak Sisa Saldo di Riwayat menjadi tautan **Ubah limit →** ke Atur Limit, dan di Beranda ada tautan **Ubah limit** di samping jatah bulan ini | `pages/riwayat.html`, `js/main.js`, `css/style.css` |

[Pull Request #7](https://github.com/adindaardhiantyy/capstone-jatahku/pull/7) memuat `Fixes #4`, `Fixes #5`, dan `Fixes #6`, dan digabung ke `main` pada 18 Desember 2026. Ketiga Issue tertutup otomatis, lalu Vercel memperbarui web live. Perbaikan dicek di build lokal pada lebar layar 1440 px dan 390 px, kemudian dicoba lagi di web live.

### 7. Before vs After

![Before vs after panel Beranda](docs/modul9/before-after-1-beranda.png)

![Before vs after kotak Sisa Saldo di Riwayat](docs/modul9/before-after-2-riwayat.png)

![Before vs after tombol Back setelah menyimpan](docs/modul9/before-after-3-tombol-back.png)

### 8. Keterbatasan Pengujian

- Pengujian berjalan tanpa pendamping, jadi *think-aloud* tidak terekam suaranya. Data kualitatif diambil dari alasan yang ditulis penguji di Google Form.
- Sesi Dimas tidak terekam Clarity, kemungkinan karena diblokir ad blocker atau setelan browser. Karena itu hanya SEQ dan komentarnya yang dipakai.
- Semua penguji memakai akun `admin` yang sama, sehingga limit dan daftar pengeluaran berubah dari satu penguji ke penguji berikutnya. Contohnya, limit sudah Rp3.000.000 sebelum Syahrul mulai Tugas 2.
- Perangkat Syahrul tercatat PC di Clarity, padahal di form ia menulis HP.

## Modul 8 — Data Dinamis & Logika Aplikasi

### Sumber Data & Layanan Form

| Bagian | Yang dipakai |
|---|---|
| Sumber data | **Supabase** (database PostgreSQL), diakses dari browser lewat library `@supabase/supabase-js` |
| Layanan form | Form Catat, Edit, dan Atur Limit langsung menyimpan ke tabel Supabase (insert, update, upsert). Tombol Hapus menghapus baris di tabel yang sama |
| Login & akun | Tetap memakai `localStorage` seperti Modul 7, karena brief Modul 8 tidak meminta login sungguhan. Setiap pengeluaran menyimpan `user_id` pemilik akun |
| Hosting | **Vercel**, otomatis build ulang setiap ada perubahan di branch `main` |

Data disimpan di dua tabel. Skema lengkapnya ada di [docs/supabase.sql](docs/supabase.sql).

| Tabel | Kolom | Isi |
|---|---|---|
| `transactions` | id, user_id, name, amount, category, date, created_at | Pengeluaran per pengguna |
| `limits` | user_id, month, amount | Limit pengeluaran per bulan (`YYYY-MM`) |

### Fitur Modul 8

1. **Data dinamis.** Kartu transaksi ditulis sekali (`createTransactionCard`) lalu di-loop dengan `.map()` dari data Supabase. Ringkasan di Beranda dan Riwayat dihitung dari data yang sama.
2. **Pencarian + filter kategori.** Kolom cari dan tombol kategori (Semua, Makanan, Transportasi, dan seterusnya) di Riwayat langsung menyaring daftar dan bisa dipakai bersamaan.
3. **Form + validasi + sanitasi.** Kolom kosong ditolak, nominal harus angka bulat 1 sampai 1.000.000.000, nama dibersihkan dari spasi berlebih, dan pesan error muncul tepat di bawah kolom yang salah.
4. **Tombol terkunci saat mengirim.** Tombol berubah jadi "Menyimpan..." atau "Menghapus..." supaya data tidak terkirim dua kali.
5. **UX states:**
   - **Loading:** skeleton berdenyut di Riwayat, Beranda, Detail, Edit, dan Atur Limit.
   - **Empty:** pesan "Yah, pengeluaran ... tidak ditemukan" dengan tombol **Reset pencarian**.
   - **Error:** pesan "Gagal memuat data" dengan tombol **Coba lagi ↻** (ditangani dengan `try/catch`).
   - **Toast:** notifikasi hijau saat berhasil dan merah saat gagal, menggantikan `alert()`.

### Panduan Mencoba untuk Mentor

Buka https://capstone-jatahku.vercel.app/pages/login.html, lalu login dengan `admin` / `admin123`.

| Halaman | Yang bisa dicoba |
|---|---|
| Riwayat Pengeluaran | Ketik "ojek" di kolom cari, klik tombol kategori, lalu gabungkan keduanya sampai hasilnya kosong dan klik **Reset pencarian** |
| Catat Pengeluaran | Klik Simpan dengan form kosong untuk melihat pesan error. Isi nominal `2.5`, lalu isi dengan benar dan simpan: tombol berubah "Menyimpan...", muncul toast, dan data tampil di Riwayat |
| Detail → Edit → Hapus | Buka salah satu transaksi, ubah nominalnya, lalu hapus lewat pop-up konfirmasi |
| Atur Limit | Ubah limit bulan ini, lalu cek Sisa Saldo di Beranda |
| Loading & error | Di Chrome DevTools, tab **Network**, pilih "Slow 4G" untuk melihat skeleton, atau "Offline" lalu refresh Riwayat untuk melihat pesan error dan tombol Coba lagi |

### Keamanan Kunci API

- URL dan kunci Supabase dibaca dari file `.env.local` lewat `import.meta.env` (Vite). File ini masuk `.gitignore`, jadi tidak ikut ter-upload ke GitHub.
- Repositori hanya berisi [`.env.example`](.env.example) yang berisi nama variabel tanpa nilai.
- Di Vercel, nilai yang sama diisi lewat **Settings → Environment Variables**.
- Kunci yang dipakai di browser hanya **publishable/anon key**, yang memang dirancang untuk sisi klien dan dibatasi oleh Row Level Security (RLS). Kunci `service_role` tidak pernah dipakai di kode.

## Fitur Aplikasi

Semua 12 frame Figma sudah diimplementasikan menjadi 10 halaman web dan 2 interaksi:

- **Home, Login, Register:** halaman awal dan akun pengguna.
- **Beranda:** ringkasan Sisa Saldo, jatah bulan ini, dan Pengeluaran Bulan Ini yang dihitung dari data, ditambah pintasan Lihat Riwayat dan Atur Limit (Modul 9).
- **Catat, Riwayat, Detail, Edit Pengeluaran:** mencatat, melihat, mengubah, dan menghapus pengeluaran.
- **Atur Limit:** menentukan batas pengeluaran per bulan.
- **Profile:** mengubah nama pengguna.

Interaksi dinamis dari Modul 7:

1. **Validasi form** di Login (frame Error Page), Register, Catat, Edit, Atur Limit, dan Profile.
2. **Menu hamburger** yang bisa dibuka-tutup di layar mobile.
3. **Pencarian** di Riwayat Pengeluaran yang langsung menyaring daftar transaksi.
4. **Pop-up modal Konfirmasi Hapus** (frame 06 - Konfirmasi Hapus).

Di Modul 7 semua data disimpan di `localStorage`. Sejak Modul 8, data pengeluaran dan limit disimpan di Supabase, sedangkan akun dan sesi login tetap di `localStorage`.

## Cara Menjalankan Proyek

Sejak Modul 8, proyek memakai **Vite**, jadi `index.html` tidak bisa lagi dibuka langsung dari folder. Butuh **Node.js** versi 20.19 atau lebih baru.

1. Clone repositori, lalu masuk ke foldernya.
   ```bash
   git clone https://github.com/adindaardhiantyy/capstone-jatahku.git
   cd capstone-jatahku
   ```
2. Pasang dependensi.
   ```bash
   npm install
   ```
3. Siapkan database Supabase:
   - Buat project di [supabase.com](https://supabase.com).
   - Jalankan isi [docs/supabase.sql](docs/supabase.sql) di **SQL Editor**.
4. Salin `.env.example` menjadi `.env.local`, lalu isi dengan Project URL dan publishable/anon key dari tombol **Connect** di dashboard Supabase.
   ```text
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=sb_publishable_xxxx
   ```
5. Jalankan server pengembangan, lalu buka http://localhost:5173.
   ```bash
   npm run dev
   ```
6. Masuk dengan **akun demo** (`admin` / `admin123`), atau buat akun baru lewat tombol **Mulai Sekarang** di Home.

Untuk membuat versi produksi, jalankan `npm run build`. Hasilnya ada di folder `dist/`, dan bisa dicek dengan `npm run preview`.

## Tech Stack

- **HTML5** semantik (`header`, `nav`, `main`, `section`, `aside`) dan `role="dialog"` untuk pop-up.
- **CSS3** murni dengan pendekatan **BEM**, design tokens sebagai CSS variables (diambil dari PRD Bagian 3.2), dan breakpoint 768px, 960px, serta 1200px.
- **JavaScript ES6+** (ES module) tanpa framework.
- **Vite** sebagai build tool dan pembaca file `.env.local`.
- **Supabase** (PostgreSQL + `@supabase/supabase-js`) sebagai database.
- **Toast** buatan sendiri (`js/toast.js`). Sonner dan Hot-Toast tidak dipakai karena khusus React.
- **Vercel** untuk hosting.
- Font **Inter** dan **Raleway** dari Google Fonts, sesuai Figma.

## Struktur Repositori

```text
capstone-jatahku/
├── index.html              ← Home Page
├── pages/
│   ├── login.html          ← Login Page + Error Page (state validasi)
│   ├── register.html       ← Register Page
│   ├── beranda.html        ← 01 - Beranda JatahKu
│   ├── riwayat.html        ← 02 - Riwayat Pengeluaran (cari + filter kategori)
│   ├── catat.html          ← 03 - Catat Pengeluaran
│   ├── detail.html         ← 04 - Detail Pengeluaran + 06 - Konfirmasi Hapus (modal)
│   ├── edit.html           ← 05 - Edit Pengeluaran
│   ├── atur-limit.html     ← Atur Limit Page
│   └── profile.html        ← Profile Page
├── css/
│   └── style.css           ← design tokens, komponen, layout, skeleton, toast
├── js/
│   ├── supabase.js         ← koneksi Supabase (dibaca dari .env.local)
│   ├── storage.js          ← akun (localStorage) + pengeluaran & limit (Supabase)
│   ├── toast.js            ← notifikasi toast
│   └── main.js             ← interaksi tiap halaman
├── assets/
├── docs/
│   ├── prompt-log.md       ← log prompt AI & perbaikan manual (Modul 7–8)
│   ├── supabase.sql        ← skema tabel & data contoh Supabase
│   ├── modul9/             ← screenshot Clarity & before vs after (Modul 9)
│   ├── Dokumentasi_Modul8_Kelompok8_JatahKu.pdf
│   └── Dokumentasi_Modul9_Kelompok8_JatahKu.pdf
├── .env.example            ← contoh isi .env.local (tanpa nilai)
├── package.json
├── vite.config.js          ← daftar 10 halaman untuk build
├── PRD.md
└── README.md
```

## Kontribusi Anggota

| Anggota | Modul 5–6 | Modul 7 |
|---|---|---|
| Adinda Dewi Ardhianti | Setup repositori, PRD Bagian 1 & 2, review PR #2 | Implementasi seluruh halaman dan interaksi, penyimpanan data, commit & push, update README, PRD, dan log prompt |
| Fadhillah Rizqia Arfin | PRD Bagian 3 (tech stack, design tokens, komponen), README awal, review PR #1 | Design tokens dan rancangan komponen dari PRD Bagian 3 menjadi dasar `css/style.css` |

## Log Prompt AI & Perbaikan Manual

Aplikasi dibangun dengan bantuan **Claude**. Di Modul 7, Claude terhubung ke file **Figma** untuk membaca ukuran, warna, dan font tiap frame. Setiap hasil dicek di browser dan disesuaikan. Log lengkapnya ada di [docs/prompt-log.md](docs/prompt-log.md).

### Modul 8

| No | Bagian | Contoh prompt |
|---|---|---|
| 1 | Vite & .env | "Pertahankan seluruh class styling di css/style.css dan struktur HTML yang sudah ada. Pasang Vite di proyek HTML/CSS/JS biasa ini tanpa mengubah tampilan ... tambahkan .env.local dan dist/ ke .gitignore dan buat .env.example." |
| 2 | Data dari Supabase | "Pindahkan data pengeluaran dan limit bulanan dari localStorage ke Supabase (tabel transactions dan limits). Koneksi dibaca dari .env.local lewat import.meta.env dan dipisah di js/supabase.js. Login tetap pakai localStorage." |
| 3 | Filter kategori + Reset | "Tambahkan tombol filter kategori di halaman Riwayat yang bisa digabung dengan pencarian, dan empty state dengan tombol Reset kalau hasilnya kosong." |
| 4 | Skeleton & error state | "Tambahkan skeleton loading berdenyut selama data dimuat. Kalau data gagal diambil, tangani dengan try/catch dan tampilkan pesan 'Gagal memuat data' dengan tombol 'Coba lagi'." |
| 5 | Toast & tombol terkunci | "Ganti banner notifikasi hijau dengan toast. Saat form dikirim, kunci tombolnya dan ubah jadi 'Menyimpan...'. Kalau gagal, tampilkan toast merah dan jangan hapus isian form." |
| 6 | Validasi nominal | "Pastikan nominal pengeluaran dan limit harus angka bulat 1 sampai 1.000.000.000, dan bersihkan spasi berlebih di nama pengeluaran sebelum disimpan." |

**Ringkasan perbaikan manual Modul 8:**

- Halaman di folder `pages/` awalnya tidak ikut ter-build oleh Vite, jadi semua 10 file HTML didaftarkan di `vite.config.js`.
- Data contoh otomatis dari Modul 7 dihapus karena akan tersimpan dobel di setiap browser baru, diganti data awal lewat SQL Editor Supabase.
- Nominal 2,5 dan 1e3 masih lolos karena form memakai `novalidate`, jadi pengecekan angka bulat ditambahkan di JavaScript.
- Sonner/Hot-Toast khusus React, jadi toast dibuat sendiri dan diletakkan di bawah header supaya tidak menutupi tombol Simpan di HP.
- Skeleton di halaman Detail dilebarkan selebar kotak isian supaya mirip tampilan aslinya.

### Modul 7

| No | Bagian | Contoh prompt |
|---|---|---|
| 1 | Design tokens & komponen | "Buatkan style.css dari design tokens PRD Bagian 3.2 dan 5 komponen reusable di Bagian 3.3, pakai BEM dan responsif." |
| 2 | Home Page | "Buatkan index.html dari frame Home Page di Figma, pakai style.css yang sudah ada, dan buat responsif." |
| 3 | Login + Error Page | "Buatkan halaman Login dari frame Login Page dan Error Page di Figma. Error Page dijadikan state validasi form, dan data akun disimpan di localStorage." |
| 4 | Register | "Buatkan halaman Register dari frame Register Page di Figma, dengan validasi form dan simpan akun ke localStorage." |
| 5 | Beranda + hamburger | "Buatkan halaman Beranda dari frame 01 - Beranda JatahKu di Figma. Tampilkan nama user dan ringkasan saldo dari localStorage, tambahkan menu hamburger untuk mobile dan tombol Logout." |
| 6 | Catat + Riwayat | "Buatkan halaman Catat Pengeluaran dan Riwayat Pengeluaran dari Figma. Form Catat divalidasi dan disimpan ke localStorage, Riwayat menampilkan daftar dan ringkasan dari data, dan kolom pencarian bisa menyaring daftar." |
| 7 | Detail + Edit + Hapus | "Buatkan halaman Detail dan Edit Pengeluaran dari Figma. Frame 06 - Konfirmasi Hapus dijadikan pop-up modal di halaman Detail. Data diambil dan diubah lewat localStorage." |
| 8 | Atur Limit + Profile | "Buatkan halaman Atur Limit dan Profile dari Figma. Limit disimpan per bulan di localStorage dan memengaruhi Sisa Saldo, nama di Profile bisa diubah." |

**Ringkasan perbaikan manual Modul 7:**

- Teks "Not registered?" di Figma berwarna putih (tidak terlihat), diubah jadi abu-abu; "Forget Password?" diseragamkan jadi "Forgot Password?".
- Checkbox Register dibuat putih saat belum dicentang dan hitam bertanda centang saat dipilih.
- Figma tidak punya versi mobile, jadi tampilan mobile dan menu hamburger dirancang sendiri dengan token yang sama.
- Frame 06 - Konfirmasi Hapus dijadikan pop-up modal, dan frame Error Page dijadikan state validasi di halaman Login.
- Ditambah pesan error per kolom, notifikasi "berhasil disimpan/dihapus", dan pesan "tidak ditemukan".
- Teks contoh "User" dan "Rpx.xxx.xxx" di Beranda diganti data asli pengguna; ditambah akun demo berisi 3 pengeluaran contoh.
- Kotak putih nyasar di frame Riwayat tidak ikut dibuat, spasi dobel di judul Atur Limit dirapikan, dan konten Profile ditengahkan.

## Git Workflow

1. Modul 5–6 (dokumen PRD) dikerjakan berdua lewat branch terpisah dan Pull Request dengan review dari rekan tim.
2. Modul 7 (implementasi kode) dikerjakan di branch `main` dengan commit kecil per halaman, supaya setiap tahap tercatat.
3. Modul 8 dikerjakan di branch `feat/dynamic-data` dengan satu commit per bagian (Vite, Supabase, filter, UX states, toast, validasi), lalu digabung ke `main` lewat [Pull Request #3](https://github.com/adindaardhiantyy/capstone-jatahku/pull/3).
4. Modul 9 dikerjakan di branch `fix/usability-iteration` dengan satu commit per Issue, lalu digabung ke `main` lewat [Pull Request #7](https://github.com/adindaardhiantyy/capstone-jatahku/pull/7) yang menutup Issue #4, #5, dan #6.
5. Semua commit memakai standar Conventional Commits: `feat:`, `fix:`, `docs:`, dan `chore:`.
