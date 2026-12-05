# JatahKu — Capstone Project Web UI/UX Developer

JatahKu adalah aplikasi web manajemen keuangan pribadi yang membantu pengguna mengatur jatah bulanan, mengontrol batas (limit) pengeluaran, dan memantau riwayat transaksi secara real-time.

Repositori ini berisi **prototipe web interaktif (Modul 7)** yang dibangun dari desain Figma Modul 5, beserta dokumen spesifikasi produk (PRD).

## Tautan Penting

| | Tautan |
|---|---|
| Repositori GitHub | https://github.com/adindaardhiantyy/capstone-jatahku |
| Demo online (GitHub Pages) | https://adindaardhiantyy.github.io/capstone-jatahku/ |
| Desain Figma (Modul 5) | [Tugas4_Kelompok8_JatahKu](https://www.figma.com/design/HeYj5b4cEEOVHmXkCbNsgl/Tugas4_Kelompok8_JatahKu?node-id=0-1) |
| PRD | [PRD.md](PRD.md) · versi PDF: [docs/PRD_Kelompok8_JatahKu.pdf](docs/PRD_Kelompok8_JatahKu.pdf) |
| Log prompt AI lengkap | [docs/prompt-log.md](docs/prompt-log.md) |

## Profil Kelompok & Pembagian Peran

- **Nama Tim:** Kelompok 8
- **Kelas / Program:** Web UI/UX Developer — Studi Independen

| Anggota | Peran / Jobdesk | Akun GitHub |
|---|---|---|
| Adinda Dewi Ardhianti | PIC 1 - Repo Maintainer & Scope Author | @adindaardhiantyy |
| Fadhillah Rizqia Arfin | PIC 2 - Tech Lead & Documentation | @Fadhillahrizqia |

## Fitur Prototipe

Semua 12 frame Figma sudah diimplementasikan menjadi 10 halaman web dan 2 interaksi:

- **Home, Login, Register:** halaman awal dan akun pengguna.
- **Beranda:** ringkasan Sisa Saldo, jatah bulan ini, dan Pengeluaran Bulan Ini yang dihitung dari data.
- **Catat, Riwayat, Detail, Edit Pengeluaran:** mencatat, melihat, mengubah, dan menghapus pengeluaran.
- **Atur Limit:** menentukan batas pengeluaran per bulan.
- **Profile:** mengubah nama pengguna.

Interaksi dinamis yang tersedia:

1. **Validasi form** di Login (frame Error Page), Register, Catat, Edit, Atur Limit, dan Profile.
2. **Menu hamburger** yang bisa dibuka-tutup di layar mobile.
3. **Pencarian** di Riwayat Pengeluaran yang langsung menyaring daftar transaksi.
4. **Pop-up modal Konfirmasi Hapus** (frame 06 - Konfirmasi Hapus).

Data akun, pengeluaran, dan limit disimpan di `localStorage` browser, jadi perubahan langsung terlihat di semua halaman dan tetap ada setelah halaman di-refresh.

## Cara Menjalankan Proyek

Proyek ini memakai HTML, CSS, dan JavaScript murni, jadi tidak perlu instalasi apa pun.

1. Clone repositori, atau unduh lewat tombol **Code → Download ZIP** lalu ekstrak.
   ```bash
   git clone https://github.com/adindaardhiantyy/capstone-jatahku.git
   ```
2. Buka file `index.html` di browser (Chrome, Edge, atau Firefox). Bisa juga memakai ekstensi **Live Server** di VS Code: klik kanan `index.html` → **Open with Live Server**.
3. Masuk dengan **akun demo**:
   - Username: `admin`
   - Password: `admin123`

   Atau buat akun baru lewat tombol **Mulai Sekarang** di Home.
4. Untuk menghapus semua data dan mulai dari awal, buka Console browser (**Ctrl + Shift + J**) lalu jalankan `localStorage.clear()`.

## Tech Stack

- **HTML5** semantik (`header`, `nav`, `main`, `section`, `aside`) dan `role="dialog"` untuk pop-up.
- **CSS3** murni dengan pendekatan **BEM**, design tokens sebagai CSS variables (diambil dari PRD Bagian 3.2), dan breakpoint 768px, 960px, serta 1200px.
- **JavaScript ES6+** tanpa framework, dengan penyimpanan data di `localStorage`.
- Font **Inter** dan **Raleway** dari Google Fonts, sesuai Figma.

## Struktur Repositori

```text
capstone-jatahku/
├── index.html              ← Home Page
├── pages/
│   ├── login.html          ← Login Page + Error Page (state validasi)
│   ├── register.html       ← Register Page
│   ├── beranda.html        ← 01 - Beranda JatahKu
│   ├── riwayat.html        ← 02 - Riwayat Pengeluaran
│   ├── catat.html          ← 03 - Catat Pengeluaran
│   ├── detail.html         ← 04 - Detail Pengeluaran + 06 - Konfirmasi Hapus (modal)
│   ├── edit.html           ← 05 - Edit Pengeluaran
│   ├── atur-limit.html     ← Atur Limit Page
│   └── profile.html        ← Profile Page
├── css/
│   └── style.css           ← design tokens, komponen, dan layout semua halaman
├── js/
│   ├── storage.js          ← simpan & ambil data dari localStorage
│   └── main.js             ← interaksi tiap halaman
├── assets/
├── docs/
│   ├── prompt-log.md       ← log prompt AI & perbaikan manual
│   └── PRD_Kelompok8_JatahKu.pdf
├── PRD.md
└── README.md
```

## Kontribusi Anggota

| Anggota | Modul 5–6 | Modul 7 |
|---|---|---|
| Adinda Dewi Ardhianti | Setup repositori, PRD Bagian 1 & 2, review PR #2 | Implementasi seluruh halaman dan interaksi, penyimpanan data, commit & push, update README, PRD, dan log prompt |
| Fadhillah Rizqia Arfin | PRD Bagian 3 (tech stack, design tokens, komponen), README awal, review PR #1 | Design tokens dan rancangan komponen dari PRD Bagian 3 menjadi dasar `css/style.css` |

## Log Prompt AI & Perbaikan Manual

Prototipe dibangun dengan bantuan **Claude** yang terhubung ke file **Figma** untuk membaca ukuran, warna, dan font tiap frame. Hasilnya lalu dicek di browser dan disesuaikan. Log lengkapnya ada di [docs/prompt-log.md](docs/prompt-log.md).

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

**Ringkasan perbaikan manual:**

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
3. Semua commit memakai standar Conventional Commits: `feat:`, `fix:`, `docs:`, dan `chore:`.