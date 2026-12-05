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