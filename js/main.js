/* =========================================================
   JatahKu — main.js
   Interaksi di semua halaman. Setiap halaman punya atribut
   data-page di <body>, misalnya <body data-page="login">,
   supaya main.js tahu fungsi mana yang perlu dijalankan.
   Butuh storage.js dimuat lebih dulu.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Menu hamburger (halaman setelah login) ---------- */
  function initNavToggle() {
    const toggle = document.querySelector('.header__toggle');
    const nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    function setOpen(isOpen) {
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
      nav.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('is-locked', isOpen);
    }

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Tutup menu saat salah satu link dipilih atau tombol Esc ditekan
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });

    // Kalau layar dilebarkan ke ukuran desktop, pastikan menu kembali normal
    window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }

  /* ---------- Halaman Login (+ state error) ---------- */
  function initLoginPage() {
    const form = document.getElementById('login-form');
    if (!form) return;

    // Kalau sudah login, langsung ke Beranda
    if (JatahKuStore.getCurrentUser()) {
      window.location.href = 'beranda.html';
      return;
    }

    const username = form.elements.username;
    const password = form.elements.password;
    const message = document.getElementById('login-message');
    const forgotLink = document.getElementById('forgot-link');
    const inputs = [username, password];

    function showMessage(text, isInfo) {
      message.textContent = text;
      message.classList.add('is-visible');
      message.classList.toggle('auth-form__message--info', Boolean(isInfo));
    }

    function showError(text) {
      showMessage(text, false);
      inputs.forEach((input) => {
        input.classList.add('auth-input--error');
        input.setAttribute('aria-invalid', 'true');
      });
    }

    function clearError() {
      message.classList.remove('is-visible', 'auth-form__message--info');
      inputs.forEach((input) => {
        input.classList.remove('auth-input--error');
        input.removeAttribute('aria-invalid');
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearError();

      const usernameValue = username.value.trim();
      const passwordValue = password.value;

      if (!usernameValue || !passwordValue) {
        showError('Username dan password wajib diisi');
        (usernameValue ? password : username).focus();
        return;
      }

      const user = JatahKuStore.login(usernameValue, passwordValue);
      if (!user) {
        showError('Username/Password salah');
        password.value = '';
        password.focus();
        return;
      }

      window.location.href = 'beranda.html';
    });

    // Error hilang begitu pengguna mulai mengetik lagi
    inputs.forEach((input) => input.addEventListener('input', clearError));

    if (forgotLink) {
      forgotLink.addEventListener('click', (event) => {
        event.preventDefault();
        clearError();
        showMessage('Fitur lupa password belum tersedia di prototipe ini', true);
      });
    }
  }

  /* ---------- Halaman Register ---------- */
  function initRegisterPage() {
    const form = document.getElementById('register-form');
    if (!form) return;

    // Kalau sudah login, langsung ke Beranda
    if (JatahKuStore.getCurrentUser()) {
      window.location.href = 'beranda.html';
      return;
    }

    const fields = {
      firstName: form.elements.firstName,
      email: form.elements.email,
      password: form.elements.password,
      confirmPassword: form.elements.confirmPassword,
    };
    const agree = form.elements.agree;
    const message = document.getElementById('register-message');
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function clearErrors() {
      message.textContent = '';
      message.classList.remove('is-visible');
      Object.values(fields).forEach((input) => {
        input.classList.remove('auth-input--error');
        input.removeAttribute('aria-invalid');
      });
      agree.classList.remove('auth-check__input--error');
    }

    function showError(text, target) {
      message.textContent = text;
      message.classList.add('is-visible');

      if (target === agree) {
        agree.classList.add('auth-check__input--error');
      } else {
        target.classList.add('auth-input--error');
        target.setAttribute('aria-invalid', 'true');
      }
      target.focus();
    }

    // Mengembalikan [pesan, elemen] untuk kesalahan pertama, atau null kalau semua benar
    function validate() {
      const name = fields.firstName.value.trim();
      const email = fields.email.value.trim();
      const password = fields.password.value;
      const confirmPassword = fields.confirmPassword.value;

      if (!name) return ['First Name wajib diisi', fields.firstName];
      if (!email) return ['Email wajib diisi', fields.email];
      if (!EMAIL_PATTERN.test(email)) return ['Format email belum benar', fields.email];
      if (password.length < 6) return ['Password minimal 6 karakter', fields.password];
      if (confirmPassword !== password) {
        return ['Confirm Password belum sama dengan Password', fields.confirmPassword];
      }
      if (!agree.checked) return ['Centang persetujuan terms and conditions dulu', agree];
      return null;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const error = validate();
      if (error) {
        showError(error[0], error[1]);
        return;
      }

      const result = JatahKuStore.registerUser({
        name: fields.firstName.value,
        email: fields.email.value,
        password: fields.password.value,
      });

      if (!result.ok) {
        showError(result.message, fields.email);
        return;
      }

      // Daftar berhasil: langsung masuk ke Beranda
      JatahKuStore.login(result.user.email, fields.password.value);
      window.location.href = 'beranda.html';
    });

    // Error hilang begitu pengguna mengubah isian
    form.addEventListener('input', clearErrors);
  }

  /* ---------- Bagian yang dipakai semua halaman setelah login ---------- */
  const PROTECTED_PAGES = ['beranda', 'riwayat', 'catat', 'detail', 'edit', 'atur-limit', 'profile'];

  // Tampilkan nama pengguna di elemen yang punya atribut data-user-name
  function fillUserName(user) {
    document.querySelectorAll('[data-user-name]').forEach((element) => {
      element.textContent = user.name;
    });
  }

  // Semua tombol dengan data-action="logout"
  function initLogoutButtons() {
    document.querySelectorAll('[data-action="logout"]').forEach((button) => {
      button.addEventListener('click', () => {
        JatahKuStore.logout();
        window.location.href = '../index.html';
      });
    });
  }

  /* ---------- Halaman Beranda ---------- */
  function initBerandaPage() {
    const summary = JatahKuStore.getMonthlySummary();
    const remaining = document.querySelector('[data-summary="remaining"]');
    const spent = document.querySelector('[data-summary="spent"]');
    const allowance = document.querySelector('[data-summary="allowance"]');

    remaining.textContent = JatahKuStore.formatRupiah(summary.remaining);
    spent.textContent = JatahKuStore.formatRupiah(summary.total);

    // Sisa saldo minus = pengeluaran sudah melewati jatah
    remaining.classList.toggle('text-warning', summary.remaining < 0);

    if (summary.limit > 0) {
      allowance.textContent = `Jatah bulan ini: ${JatahKuStore.formatRupiah(summary.limit)}`;
    } else {
      allowance.innerHTML = 'Jatah bulan ini belum diatur. <a href="atur-limit.html">Atur sekarang</a>';
    }
  }

  /* ---------- Jalankan sesuai halaman ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavToggle();

    const page = document.body.dataset.page;
    if (page === 'login') initLoginPage();
    if (page === 'register') initRegisterPage();

    if (PROTECTED_PAGES.includes(page)) {
      // Halaman ini hanya untuk pengguna yang sudah login
      const user = JatahKuStore.getCurrentUser();
      if (!user) {
        window.location.replace('login.html');
        return;
      }

      JatahKuStore.prepareDemoData();
      fillUserName(user);
      initLogoutButtons();

      if (page === 'beranda') initBerandaPage();
    }
  });
})();