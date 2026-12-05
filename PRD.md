# PRODUCT REQUIREMENTS DOCUMENT (PRD) — JATAHKU

**Nama Produk:** JatahKu (Personal Financial & Allowance Management App)  
**Versi Dokumen:** 2.0 (Modul 7 — Prototipe Web Interaktif)  
**Tim Penyusun:** Adinda Dewi Ardhianti dan Fadhillah Rizqia Arfin  
**Nama Tim:** Kelompok 8  
**Program:** Web UI/UX Developer — Studi Independen  
**Repositori GitHub:** https://github.com/adindaardhiantyy/capstone-jatahku  
**Demo Online (GitHub Pages):** https://adindaardhiantyy.github.io/capstone-jatahku/  
**Desain Figma (Modul 5):** https://www.figma.com/design/HeYj5b4cEEOVHmXkCbNsgl/Tugas4_Kelompok8_JatahKu?node-id=0-1

---

# 1. PRODUCT OVERVIEW (PIC 1)

## 1.1 Latar Belakang dan Masalah

Banyak individu dan mahasiswa mengalami kesulitan dalam mengontrol pengeluaran harian sehingga uang bulanan yang dimiliki sering kali habis sebelum akhir bulan.

Masalah utama yang dihadapi meliputi:

1. Kurangnya visibilitas terhadap sisa jatah uang harian maupun bulanan secara real-time.
2. Pencatatan transaksi secara manual yang dianggap rumit dan kurang fleksibel.
3. Tidak adanya mekanisme peringatan atau pengaturan batas pengeluaran (limit) yang membantu pengguna mengontrol keuangan.

Aplikasi JatahKu hadir sebagai solusi berupa aplikasi web manajemen keuangan pribadi yang membantu pengguna mencatat pengeluaran, memantau riwayat transaksi, menetapkan batas pengeluaran, serta mengedit data transaksi secara intuitif.

## 1.2 Tujuan Produk

Tujuan pengembangan aplikasi JatahKu adalah:

1. Menyediakan dashboard visual (Beranda) yang menampilkan informasi sisa jatah uang secara transparan.
2. Memfasilitasi pengelolaan transaksi secara menyeluruh, mulai dari mencatat pengeluaran, melihat detail, mengedit data, hingga menghapus transaksi melalui halaman konfirmasi.
3. Menerapkan fitur pengaturan batas pengeluaran melalui fitur Atur Limit.
4. Membantu pengguna memahami dan mengontrol pola pengeluaran secara lebih teratur.

## 1.3 User Persona

| Atribut | Detail Target Pengguna |
|---|---|
| Nama (Fiktif) | Aditia Pratama |
| Usia / Pekerjaan | 21 Tahun / Mahasiswa & Freelancer |
| Perangkat Utama | Laptop / Mobile Browser (Web Responsive) |
| Kebutuhan | Mengetahui sisa uang bulanan dan mencatat pengeluaran dengan cepat |
| Tujuan | Mengelola keuangan pribadi agar pengeluaran tidak melebihi anggaran |
| Permasalahan | Sulit memantau sisa uang dan sering lupa mencatat transaksi |
| Ekspektasi | Tampilan sederhana, informatif, dan mudah digunakan |

### Kebutuhan Pengguna

Pengguna membutuhkan aplikasi yang dapat:

- Menampilkan sisa jatah uang secara jelas.
- Mempermudah pencatatan pengeluaran.
- Menampilkan riwayat transaksi.
- Mengubah dan menghapus transaksi.
- Mengatur limit pengeluaran sesuai kebutuhan.

---

# 2. FIGMA BREAKDOWN & USER FLOW (PIC 1)

## 2.1 Breakdown 12 Frame Figma

Berikut merupakan pembagian 12 frame pada desain prototipe Figma JatahKu:

| No. | Nama Frame | Fungsi |
|---|---|---|
| 1 | Home Page | Halaman awal aplikasi JatahKu. |
| 2 | Login Page | Halaman masuk bagi pengguna yang telah memiliki akun. |
| 3 | 01 - Beranda JatahKu | Menampilkan dashboard dan informasi keuangan pengguna. |
| 4 | 02 - Riwayat Pengeluaran | Menampilkan daftar riwayat transaksi pengeluaran. |
| 5 | 03 - Catat Pengeluaran | Memfasilitasi pengguna untuk mencatat transaksi baru. |
| 6 | 04 - Detail Pengeluaran | Menampilkan informasi detail transaksi yang dipilih. |
| 7 | 05 - Edit Pengeluaran | Memfasilitasi perubahan data transaksi. |
| 8 | 06 - Konfirmasi Hapus | Menampilkan konfirmasi sebelum transaksi dihapus. |
| 9 | Atur Limit Page | Memfasilitasi pengaturan batas pengeluaran. |
| 10 | Profile Page | Menampilkan informasi profil pengguna. |
| 11 | Error Page | Menampilkan informasi kesalahan, termasuk kesalahan username atau password. |
| 12 | Register Page | Halaman pendaftaran akun pengguna baru. |

## 2.2 User Flow Aplikasi

Alur penggunaan aplikasi JatahKu dirancang agar pengguna dapat mengakses fitur utama secara mudah dan terstruktur.

### A. Alur Registrasi dan Login

1. Pengguna membuka Home Page.
2. Pengguna memilih Login Page atau Register Page.
3. Pengguna memasukkan informasi akun.
4. Sistem melakukan validasi data.
5. Jika data benar, pengguna diarahkan menuju Beranda JatahKu.
6. Jika data salah, sistem menampilkan Error Page.

### B. Alur Pengelolaan Pengeluaran

1. Pengguna masuk ke halaman Beranda JatahKu.
2. Pengguna memilih menu Catat Pengeluaran.
3. Pengguna memasukkan informasi transaksi.
4. Pengguna menyimpan transaksi.
5. Transaksi ditampilkan pada Riwayat Pengeluaran.
6. Pengguna dapat membuka Detail Pengeluaran.
7. Pengguna dapat memilih Edit Pengeluaran untuk mengubah data.
8. Pengguna dapat memilih Hapus dan melakukan konfirmasi melalui Konfirmasi Hapus.

### C. Alur Pengaturan Limit

1. Pengguna membuka halaman Atur Limit.
2. Pengguna menentukan batas pengeluaran.
3. Pengguna menyimpan pengaturan limit.
4. Informasi batas pengeluaran digunakan sebagai acuan dalam mengontrol keuangan.

### D. Alur Profil Pengguna

1. Pengguna membuka menu Profile.
2. Sistem menampilkan informasi profil pengguna.

---

# 3. TECH STACK PLAN, TOKENS & COMPONENTS (PIC 2)

## 3.1 Rencana Teknologi (Modul 7 Prep)

- **Markup:** HTML5 Semantik (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`).
- **Styling:** CSS3 Murni dengan Pendekatan BEM / Modular CSS dan Sistem Kisi 8-Piksel (8pt Grid System).
- **Scripting / Logika:** JavaScript ES6+ (DOM Manipulation, State Management sederhana, Event Listeners).
- **Aksesibilitas Target:** Lolos Standar WCAG 2.2 AA (rasio kontras warna minimal 4.5:1 untuk teks normal).
- **Penyimpanan Data (ditambahkan di Modul 7):** `localStorage` browser untuk menyimpan akun, sesi login, pengeluaran, dan limit bulanan, sehingga prototipe bersifat stateful tanpa server.

## 3.2 Design Tokens (Dipetakan dari Figma Variables)

Figma JatahKu memakai dua koleksi variabel: Primitive (nilai mentah, 45 variabel) dan Semantics (peran/penggunaan, 41 variabel yang merujuk ke Primitive). Struktur dua lapis yang sama akan digunakan pada CSS di Modul 7.

### A. Koleksi Primitive

| Grup | Token | Nilai |
|---|---|---|
| color/neutral | 0, 50, 100, 200, 300 | #FFFFFF, #F8FAFC, #F1F5F9, #E2E8F0, #CBD5E1 |
| color/neutral | 400, 500, 600, 700, 800, 900 | #94A3B8, #64748B, #475569, #334155, #1E293B, #0F172A |
| color/blue | 50, 100, 600, 700, 800 | #EFF6FF, #DBEAFE, #2563EB, #1D4ED8, #1E40AF |
| color/red | 50, 100, 700, 800 | #FEF2F2, #FEE2E2, #B91C1C, #991B1B |
| color/green | 50, 100, 700, 800 | #F0FDF4, #DCFCE7, #15803D, #166534 |
| color/amber | 50, 100, 700, 800 | #FFFBEB, #FEF3C7, #B45309, #92400E |
| space | 0, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80 | Dalam px |
| radius | 4, 8, 12, 18, full | 4, 8, 12, 16, 999 px |
| shadows | default | #FFFFFF |

### B. Koleksi Semantics (41 variabel, alias ke Primitive)

| Grup | Token = Alias ke Primitive |
|---|---|
| color/bg | page = neutral/50; surface = neutral/0; subtle = neutral/100; inverse = neutral/900 |
| color/text | primary = neutral/900; secondary = neutral/600; placeholder = neutral/500; inverse = neutral/0; on-action = neutral/0; link = blue/700 |
| color/border | default = neutral/200; input = neutral/500; focus = blue/600 |
| color/action | primary = blue/600; primary-hover = blue/700; primary-pressed = blue/800; disabled-bg = neutral/100; disabled-text = neutral/500 |
| color/feedback | danger = red/700; danger-text = red/700; danger-bg = red/50; success-text = green/800; success-bg = green/100; success-icon = green/700; warning-text = amber/800; warning-bg = amber/100; warning-icon = amber/700 |
| space/padding | xs = space/4; sm = space/8; md = space/16; lg = space/24; xl = space/32 |
| space/gap | xs = space/4; sm = space/8; md = space/16; lg = space/24; section = space/40 |
| radius | control = radius/8; card = radius/12; modal = radius/16 (nama Figma: 18); fill = radius/full |

### C. Implementasi Design Tokens di CSS (:root)

```css
:root {
  /* PRIMITIVE - warna */
  --color-neutral-0: #FFFFFF;
  --color-neutral-50: #F8FAFC;
  --color-neutral-100: #F1F5F9;
  --color-neutral-200: #E2E8F0;
  --color-neutral-300: #CBD5E1;
  --color-neutral-400: #94A3B8;
  --color-neutral-500: #64748B;
  --color-neutral-600: #475569;
  --color-neutral-700: #334155;
  --color-neutral-800: #1E293B;
  --color-neutral-900: #0F172A;

  --color-blue-50: #EFF6FF;
  --color-blue-100: #DBEAFE;
  --color-blue-600: #2563EB;
  --color-blue-700: #1D4ED8;
  --color-blue-800: #1E40AF;

  --color-red-50: #FEF2F2;
  --color-red-100: #FEE2E2;
  --color-red-700: #B91C1C;
  --color-red-800: #991B1B;

  --color-green-50: #F0FDF4;
  --color-green-100: #DCFCE7;
  --color-green-700: #15803D;
  --color-green-800: #166534;

  --color-amber-50: #FFFBEB;
  --color-amber-100: #FEF3C7;
  --color-amber-700: #B45309;
  --color-amber-800: #92400E;

  /* PRIMITIVE - space (px) */
  --space-0: 0;
  --space-4: 4px;
  --space-8: 8px;
  --space-12: 12px;
  --space-16: 16px;
  --space-24: 24px;
  --space-32: 32px;
  --space-40: 40px;
  --space-48: 48px;
  --space-64: 64px;
  --space-80: 80px;

  /* PRIMITIVE - radius */
  --radius-4: 4px;
  --radius-8: 8px;
  --radius-12: 12px;
  --radius-16: 16px;
  --radius-full: 999px;

  /* SEMANTICS - warna */
  --color-bg-page: var(--color-neutral-50);
  --color-bg-surface: var(--color-neutral-0);
  --color-bg-subtle: var(--color-neutral-100);
  --color-bg-inverse: var(--color-neutral-900);

  --color-text-primary: var(--color-neutral-900);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-placeholder: var(--color-neutral-500);
  --color-text-inverse: var(--color-neutral-0);
  --color-text-on-action: var(--color-neutral-0);
  --color-text-link: var(--color-blue-700);

  --color-border-default: var(--color-neutral-200);
  --color-border-input: var(--color-neutral-500);
  --color-border-focus: var(--color-blue-600);

  /* SEMANTICS - action */
  --color-action-primary: var(--color-blue-600);
  --color-action-primary-hover: var(--color-blue-700);
  --color-action-primary-pressed: var(--color-blue-800);
  --color-action-disabled-bg: var(--color-neutral-100);
  --color-action-disabled-text: var(--color-neutral-500);

  /* SEMANTICS - feedback */
  --color-feedback-danger: var(--color-red-700);
  --color-feedback-danger-text: var(--color-red-700);
  --color-feedback-danger-bg: var(--color-red-50);
  --color-feedback-success-text: var(--color-green-800);
  --color-feedback-success-bg: var(--color-green-100);
  --color-feedback-success-icon: var(--color-green-700);
  --color-feedback-warning-text: var(--color-amber-800);
  --color-feedback-warning-bg: var(--color-amber-100);
  --color-feedback-warning-icon: var(--color-amber-700);

  /* SEMANTICS - space */
  --padding-xs: var(--space-4);
  --padding-sm: var(--space-8);
  --padding-md: var(--space-16);
  --padding-lg: var(--space-24);
  --padding-xl: var(--space-32);

  --gap-xs: var(--space-4);
  --gap-sm: var(--space-8);
  --gap-md: var(--space-16);
  --gap-lg: var(--space-24);
  --gap-section: var(--space-40);

  /* SEMANTICS - radius */
  --radius-control: var(--radius-8);
  --radius-card: var(--radius-12);
  --radius-modal: var(--radius-16);
  --radius-fill: var(--radius-full);
}
```

**Catatan Pemetaan ke Desain:** Tombol utama memakai action/primary (hover dan pressed memakai blue/700 dan blue/800), tombol nonaktif memakai disabled-bg dan disabled-text, serta field fokus memakai border/focus. Warna cokelat-oranye pada Pengeluaran Bulan Ini, border Error Page, dan teks tombol Hapus sesuai dengan palet feedback/warning (amber), sedangkan tombol Ya, Hapus memakai warning-bg (amber/100). Palet feedback/danger (red/700) disiapkan untuk status error yang sebenarnya.

## 3.3 Komponen Reusable (Target Implementasi Modul 7)

1. **Button Component:** Varian primary (action/primary, state :hover dan :active memakai primary-hover dan primary-pressed), secondary (abu, misalnya Batal), outline (Hapus), warning (Ya, Hapus), dan disabled (action/disabled-bg dan disabled-text).
2. **Form Input Group:** Form field dengan state default (border/input), focus (border/focus), dan error (disertai pesan pembantu).
3. **Transaction Card:** Kartu ringkasan transaksi dengan slot dinamis untuk nama transaksi, tanggal, dan nominal.
4. **Confirmation Card:** Kartu konfirmasi reusable untuk layar 06 - Konfirmasi Hapus (pertanyaan, teks peringatan, serta tombol Batal dan Ya, Hapus).
5. **Summary Card:** Kartu ringkasan angka (Total Pengeluaran, Jumlah Transaksi, Sisa Saldo) yang dipakai di 02 - Riwayat Pengeluaran dan panel saldo di Beranda.

## 3.4 Standardisasi Pesan Commit (Conventional Commits)

- **feat:** Penambahan fitur baru / section dokumen baru.
- **docs:** Perubahan atau penambahan pada dokumentasi (PRD.md, README.md).
- **chore:** Pengaturan repositori (.gitignore, struktur folder).
- **fix:** Perbaikan kesalahan penulisan atau bug pada repositori.

---

# 4. IMPLEMENTASI PROTOTIPE WEB (MODUL 7)

## 4.1 Ringkasan Hasil

Seluruh 12 frame Figma telah diimplementasikan menjadi prototipe web interaktif memakai HTML5, CSS3, dan JavaScript ES6+ sesuai rencana teknologi pada Bagian 3.1. Design tokens pada Bagian 3.2 dipakai langsung sebagai CSS variables di `css/style.css`, dan lima komponen reusable pada Bagian 3.3 diimplementasikan dengan penamaan BEM.

- **Repositori:** https://github.com/adindaardhiantyy/capstone-jatahku
- **Demo online:** https://adindaardhiantyy.github.io/capstone-jatahku/
- **Desain Figma:** https://www.figma.com/design/HeYj5b4cEEOVHmXkCbNsgl/Tugas4_Kelompok8_JatahKu?node-id=0-1

## 4.2 Pemetaan Frame Figma ke Halaman Web

| No. | Frame Figma | File / Bentuk Implementasi | Keterangan |
|---|---|---|---|
| 1 | Home Page | `index.html` | Halaman awal, tautan ke Login dan Register. |
| 2 | Login Page | `pages/login.html` | Login dengan username atau email. |
| 3 | 01 - Beranda JatahKu | `pages/beranda.html` | Sisa Saldo, jatah, dan pengeluaran bulan ini dihitung dari data. |
| 4 | 02 - Riwayat Pengeluaran | `pages/riwayat.html` | Daftar transaksi, pencarian, dan kartu ringkasan. |
| 5 | 03 - Catat Pengeluaran | `pages/catat.html` | Form dengan validasi per kolom. |
| 6 | 04 - Detail Pengeluaran | `pages/detail.html` | Menampilkan satu transaksi berdasarkan `?id=`. |
| 7 | 05 - Edit Pengeluaran | `pages/edit.html` | Form terisi data lama, lalu disimpan ulang. |
| 8 | 06 - Konfirmasi Hapus | Pop-up modal di `pages/detail.html` | Dijadikan interaksi, bukan halaman terpisah. |
| 9 | Atur Limit Page | `pages/atur-limit.html` | Limit disimpan per bulan. |
| 10 | Profile Page | `pages/profile.html` | Nama pengguna bisa diubah. |
| 11 | Error Page | State error di `pages/login.html` | Muncul saat username/password salah atau kosong. |
| 12 | Register Page | `pages/register.html` | Validasi lengkap, lalu langsung masuk ke Beranda. |

Figma hanya berisi desain desktop (1440 px), sehingga tampilan tablet dan mobile disusun sendiri dengan token yang sama. Breakpoint yang dipakai adalah 768 px, 960 px, dan 1200 px.

## 4.3 Interaksi dan Logika Dinamis

| No. | Interaksi | Lokasi | Perilaku |
|---|---|---|---|
| 1 | Validasi form | Login, Register, Catat, Edit, Atur Limit, Profile | Kolom yang salah diberi border amber dan pesan error; pesan hilang saat kolom diubah. |
| 2 | Menu hamburger | Semua halaman setelah login (layar < 768 px) | Dibuka-tutup dengan tombol, menutup dengan Esc atau saat memilih menu. |
| 3 | Pencarian (filter data dinamis) | Riwayat Pengeluaran | Daftar langsung tersaring berdasarkan nama atau kategori saat mengetik. |
| 4 | Pop-up modal | Detail Pengeluaran | Konfirmasi sebelum menghapus; ditutup dengan Batal, Esc, atau klik di luar kartu. |

Seluruh data (akun, sesi login, pengeluaran, limit) disimpan di `localStorage` melalui `js/storage.js`. Halaman setelah login diproteksi: pengguna yang belum login diarahkan ke Login.

## 4.4 Panduan Menjalankan Proyek

1. Clone repositori: `git clone https://github.com/adindaardhiantyy/capstone-jatahku.git`, atau unduh ZIP dari GitHub.
2. Buka `index.html` di browser (Chrome, Edge, atau Firefox), atau gunakan Live Server di VS Code. Bisa juga langsung membuka demo online.
3. Masuk dengan akun demo **admin / admin123**, atau buat akun baru lewat Register.
4. Untuk mengosongkan data, jalankan `localStorage.clear()` di Console browser.

## 4.5 Contoh Prompt AI yang Digunakan

Prototipe dibangun dengan bantuan Claude yang terhubung ke file Figma untuk membaca ukuran, warna, dan font setiap frame. Log lengkap tersedia di `docs/prompt-log.md`.

| No. | Bagian | Contoh Prompt |
|---|---|---|
| 1 | Design tokens & komponen | "Buatkan style.css dari design tokens PRD Bagian 3.2 dan 5 komponen reusable di Bagian 3.3, pakai BEM dan responsif." |
| 2 | Home Page | "Buatkan index.html dari frame Home Page di Figma, pakai style.css yang sudah ada, dan buat responsif." |
| 3 | Login + Error Page | "Buatkan halaman Login dari frame Login Page dan Error Page di Figma. Error Page dijadikan state validasi form, dan data akun disimpan di localStorage." |
| 4 | Register | "Buatkan halaman Register dari frame Register Page di Figma, dengan validasi form dan simpan akun ke localStorage." |
| 5 | Beranda + hamburger | "Buatkan halaman Beranda dari frame 01 - Beranda JatahKu di Figma. Tampilkan nama user dan ringkasan saldo dari localStorage, tambahkan menu hamburger untuk mobile dan tombol Logout." |
| 6 | Catat + Riwayat | "Buatkan halaman Catat Pengeluaran dan Riwayat Pengeluaran dari Figma. Form Catat divalidasi dan disimpan ke localStorage, Riwayat menampilkan daftar dan ringkasan dari data, dan kolom pencarian bisa menyaring daftar." |
| 7 | Detail + Edit + Hapus | "Buatkan halaman Detail dan Edit Pengeluaran dari Figma. Frame 06 - Konfirmasi Hapus dijadikan pop-up modal di halaman Detail. Data diambil dan diubah lewat localStorage." |
| 8 | Atur Limit + Profile | "Buatkan halaman Atur Limit dan Profile dari Figma. Limit disimpan per bulan di localStorage dan memengaruhi Sisa Saldo, nama di Profile bisa diubah." |

## 4.6 Catatan Perbaikan Manual

| Halaman | Perbaikan dari hasil AI / desain |
|---|---|
| Login | Teks "Not registered?" di Figma berwarna putih sehingga tidak terlihat, diubah jadi abu-abu. "Forget Password?" diseragamkan jadi "Forgot Password?". Ditambah akun demo. |
| Register | Checkbox dibuat putih bergaris hitam saat belum dicentang, dan hitam bertanda centang saat dipilih. |
| Beranda | Teks contoh "User" dan nominal contoh diganti data asli pengguna; "Jatah bulan ini" ditambah nominalnya. Menu hamburger dirancang sendiri karena Figma tidak punya versi mobile. |
| Catat & Riwayat | Tanggal otomatis terisi hari ini; ditambah pesan error per kolom; kotak putih nyasar di frame Riwayat tidak ikut dibuat; kartu transaksi ditambah kategori. |
| Detail & Edit | Frame Konfirmasi Hapus dijadikan pop-up modal; kolom Jumlah di Edit memakai input angka; ditambah pesan "tidak ditemukan". |
| Atur Limit & Profile | Spasi dobel di judul dirapikan; bulan otomatis terisi bulan ini; konten Profile ditengahkan; ditambah teks bantuan bahwa nama dipakai untuk login. |

## 4.7 Kontribusi Anggota

| Anggota | Modul 5–6 | Modul 7 |
|---|---|---|
| Adinda Dewi Ardhianti | Setup repositori, PRD Bagian 1 & 2, review PR #2 | Implementasi seluruh halaman dan interaksi, penyimpanan data, commit & push, update README, PRD, dan log prompt |
| Fadhillah Rizqia Arfin | PRD Bagian 3 (tech stack, design tokens, komponen), README awal, review PR #1 | Design tokens dan rancangan komponen dari PRD Bagian 3 menjadi dasar `css/style.css` |

## 4.8 Riwayat Commit Modul 7

| No. | Commit | Pesan |
|---|---|---|
| 1 | 23562ae | chore: setup struktur folder prototipe |
| 2 | 2fa1fb7 | feat: tambah design tokens dan komponen dasar css |
| 3 | fa4ac91 | feat: tambah halaman home |
| 4 | c638ef9 | feat: tambah halaman login dengan validasi form |
| 5 | e6ac39d | feat: tambah halaman register dengan validasi form |
| 6 | 8046c7e | feat: tambah halaman beranda dan menu hamburger |
| 7 | d9c6619 | feat: tambah halaman beranda dan menu hamburger (log prompt) |
| 8 | c715326 | feat: tambah halaman catat dan riwayat pengeluaran |
| 9 | 15dd590 | feat: tambah halaman detail, edit, dan modal konfirmasi hapus |
| 10 | 4385270 | feat: tambah halaman atur limit dan profile |

---

**Akhir Dokumen — Bagian 1, 2, 3 (PIC 1 & PIC 2), dan Bagian 4 (Implementasi Modul 7)**