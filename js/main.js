/* =========================================================
   JatahKu — main.js
   Interaksi di semua halaman. Setiap halaman punya atribut
   data-page di <body>, misalnya <body data-page="login">,
   supaya main.js tahu fungsi mana yang perlu dijalankan.
   Data diambil lewat storage.js (di-import sebagai ES module).
   ========================================================= */

import JatahKuStore from './storage.js';
import { showToast } from './toast.js';

/* ---------- Microsoft Clarity (perekam usability testing Modul 9) ---------- */
(function (c, l, a, r, i, t, y) {
  c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
  t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
  y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
})(window, document, 'clarity', 'script', 'zszljmklg2');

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

  /* ---------- UX states: skeleton loading & error state ---------- */
  // Teks yang sedang dimuat diganti kotak abu-abu berdenyut (skeleton)
  function setSkeleton(elements, isLoading) {
    elements.forEach((element) => element.classList.toggle('skeleton', isLoading));
  }

  // Kartu transaksi bohongan yang tampil selama daftar dimuat
  function createSkeletonCards(count = 3) {
    return Array.from({ length: count }, () => {
      const item = document.createElement('li');
      item.className = 'transaction-card transaction-card--skeleton';
      item.setAttribute('aria-hidden', 'true');
      item.innerHTML = `
        <div class="transaction-card__info">
          <span class="skeleton-line skeleton-line--title"></span>
          <span class="skeleton-line skeleton-line--meta"></span>
        </div>
        <span class="skeleton-line skeleton-line--amount"></span>`;
      return item;
    });
  }

  // Kotak "Gagal memuat data" + tombol Coba lagi, disisipkan di dekat elemen anchor.
  // position mengikuti insertAdjacentElement: 'beforebegin', 'afterend', 'beforeend', dst.
  function showLoadError(anchor, error, onRetry, position = 'beforebegin') {
    console.error('[JatahKu]', error);

    const box = document.createElement('div');
    box.className = 'load-error';
    box.setAttribute('role', 'alert');

    const title = document.createElement('p');
    title.className = 'load-error__title';
    title.textContent = 'Gagal memuat data';

    const text = document.createElement('p');
    text.className = 'load-error__text';
    text.textContent = error.message || 'Terjadi kesalahan. Coba lagi beberapa saat lagi.';

    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn btn--primary load-error__retry';
    retry.textContent = 'Coba lagi ↻';
    retry.addEventListener('click', () => {
      box.remove();
      onRetry();
    });

    box.append(title, text, retry);
    anchor.insertAdjacentElement(position, box);
    return box;
  }

  /* ---------- Halaman Beranda ---------- */
  function initBerandaPage() {
    const remaining = document.querySelector('[data-summary="remaining"]');
    const spent = document.querySelector('[data-summary="spent"]');
    const allowance = document.querySelector('[data-summary="allowance"]');
    const panelBody = document.querySelector('.hero__panel-body');
    const values = [remaining, spent, allowance];

    async function load() {
      setSkeleton(values, true);
      try {
        const summary = await JatahKuStore.getMonthlySummary();
        remaining.textContent = JatahKuStore.formatRupiah(summary.remaining);
        spent.textContent = JatahKuStore.formatRupiah(summary.total);

        // Sisa saldo minus = pengeluaran sudah melewati jatah
        remaining.classList.toggle('text-warning', summary.remaining < 0);

        if (summary.limit > 0) {
          // Tautan "Ubah limit" di samping jatah, supaya angka di panel tidak jadi dead click (Issue #6)
          const editLimit = document.createElement('a');
          editLimit.href = 'atur-limit.html';
          editLimit.textContent = 'Ubah limit';
          allowance.textContent = `Jatah bulan ini: ${JatahKuStore.formatRupiah(summary.limit)} · `;
          allowance.append(editLimit);
        } else {
          allowance.innerHTML = 'Jatah bulan ini belum diatur. <a href="atur-limit.html">Atur sekarang</a>';
        }
      } catch (error) {
        remaining.textContent = '-';
        spent.textContent = '-';
        allowance.textContent = '';
        showLoadError(panelBody, error, load, 'beforeend');
      } finally {
        setSkeleton(values, false);
      }
    }

    load();
  }

  /* ---------- Notifikasi status (setelah simpan/hapus/ubah) ---------- */
  const NOTICES = {
    tersimpan: 'Pengeluaran berhasil disimpan.',
    diperbarui: 'Perubahan pengeluaran berhasil disimpan.',
    terhapus: 'Pengeluaran berhasil dihapus.',
    'profil-tersimpan': 'Perubahan profil berhasil disimpan.',
  };

  /* ---------- Tombol yang sedang memproses ---------- */
  // Kunci tombol dan ganti teksnya (misalnya "Menyimpan...") supaya data tidak
  // terkirim dua kali. Mengembalikan fungsi untuk membuka kunci lagi.
  function lockButton(button, busyText) {
    const idleText = button.textContent;
    button.disabled = true;
    button.textContent = busyText;
    button.setAttribute('aria-busy', 'true');

    return () => {
      button.disabled = false;
      button.textContent = idleText;
      button.removeAttribute('aria-busy');
    };
  }

  // Toast merah saat menyimpan/menghapus gagal. Isian form tidak hilang.
  function showSaveError(prefix, error) {
    console.error('[JatahKu]', error);
    showToast(`${prefix} ${error.message}`, 'error');
  }

  // Membaca ?status=... di alamat halaman lalu menampilkan pesannya
  function showStatusNotice() {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');
    if (!NOTICES[status]) return;

    showToast(NOTICES[status]);

    // Hapus ?status dari alamat supaya pesan tidak muncul lagi saat refresh
    try {
      params.delete('status');
      const rest = params.toString();
      window.history.replaceState(null, '', window.location.pathname + (rest ? `?${rest}` : ''));
    } catch (error) {
      // Beberapa browser menolak ini saat file dibuka langsung (file://), tidak masalah
    }
  }

  /* ---------- Form pengeluaran (dipakai halaman Catat dan Edit) ---------- */
  function todayISO() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
  }

  // checks = [[input, benar/salah], ...]. Kolom yang salah diberi tanda error.
  // Mengembalikan true kalau semua isian benar.
  function markInvalidFields(checks) {
    let firstInvalid = null;
    checks.forEach(([input, isValid]) => {
      input.closest('.form-group').classList.toggle('form-group--error', !isValid);
      if (isValid) {
        input.removeAttribute('aria-invalid');
      } else {
        input.setAttribute('aria-invalid', 'true');
        firstInvalid = firstInvalid || input;
      }
    });

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  // Nominal harus bilangan bulat 1 sampai 1 miliar. Pengecekan ini tetap perlu
  // walau input bertipe number, karena form memakai novalidate (2,5 atau 1e3 bisa lolos).
  const MAX_AMOUNT = 1000000000;

  function isValidAmount(value) {
    const text = String(value).trim();
    const number = Number(text);
    return /^\d+$/.test(text) && Number.isInteger(number) && number >= 1 && number <= MAX_AMOUNT;
  }

  function validateExpenseForm(form) {
    const fields = form.elements;
    return markInvalidFields([
      [fields.name, fields.name.value.trim() !== ''],
      [fields.amount, isValidAmount(fields.amount.value)],
      [fields.category, fields.category.value !== ''],
      [fields.date, fields.date.value !== ''],
    ]);
  }

  function readExpenseForm(form) {
    const fields = form.elements;
    return {
      name: fields.name.value,
      amount: Number(fields.amount.value),
      category: fields.category.value,
      date: fields.date.value,
    };
  }

  // Pesan error hilang begitu kolomnya diubah
  function clearErrorOnInput(form) {
    form.addEventListener('input', (event) => {
      const group = event.target.closest('.form-group');
      if (group) group.classList.remove('form-group--error');
      event.target.removeAttribute('aria-invalid');
    });
  }

  /* ---------- Halaman Catat Pengeluaran ---------- */
  function initCatatPage() {
    const form = document.getElementById('expense-form');
    form.elements.date.value = todayISO();
    clearErrorOnInput(form);

    const submit = form.querySelector('[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submit.disabled || !validateExpenseForm(form)) return;

      const unlock = lockButton(submit, 'Menyimpan...');
      try {
        await JatahKuStore.addTransaction(readExpenseForm(form));
        // replace(): halaman form tidak masuk riwayat browser, jadi tombol Back
        // tidak membuka lagi form yang sudah terkirim dan data tidak tersimpan dobel (Issue #5).
        form.reset();
        window.location.replace('riwayat.html?status=tersimpan');
      } catch (error) {
        showSaveError('Pengeluaran belum tersimpan.', error);
        unlock();
      }
    });
  }

  /* ---------- Halaman Riwayat Pengeluaran ---------- */
  function createTransactionCard(item) {
    const listItem = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'transaction-card';
    link.href = `detail.html?id=${encodeURIComponent(item.id)}`;

    const info = document.createElement('div');
    info.className = 'transaction-card__info';

    const name = document.createElement('p');
    name.className = 'transaction-card__name';
    name.textContent = item.name;

    const date = document.createElement('p');
    date.className = 'transaction-card__date';
    date.textContent = `${JatahKuStore.formatDate(item.date)} · ${item.category}`;

    const amount = document.createElement('p');
    amount.className = 'transaction-card__amount';
    amount.textContent = JatahKuStore.formatRupiah(item.amount);

    info.append(name, date);
    link.append(info, amount);
    listItem.append(link);
    return listItem;
  }

  function initRiwayatPage() {
    const list = document.getElementById('transaction-list');
    const empty = document.getElementById('history-empty');
    const search = document.getElementById('search-input');
    const summaryEls = {
      spent: document.querySelector('[data-summary="spent"]'),
      count: document.querySelector('[data-summary="count"]'),
      remaining: document.querySelector('[data-summary="remaining"]'),
      limit: document.querySelector('[data-summary="limit"]'),
    };
    let transactions = [];
    let isLoaded = false;

    // Ambil daftar transaksi dan limit bersamaan dari Supabase
    async function load() {
      isLoaded = false;
      empty.hidden = true;
      list.hidden = false;
      list.setAttribute('aria-busy', 'true');
      list.replaceChildren(...createSkeletonCards());
      setSkeleton(Object.values(summaryEls), true);

      try {
        const [items, limit] = await Promise.all([
          JatahKuStore.getTransactions(),
          JatahKuStore.getLimit(),
        ]);
        transactions = items;
        isLoaded = true;
        showSummary(JatahKuStore.summarize(transactions, limit));
        render();
      } catch (error) {
        list.replaceChildren();
        list.hidden = true;
        Object.values(summaryEls).forEach((element) => {
          element.textContent = '-';
        });
        showLoadError(list, error, load);
      } finally {
        list.removeAttribute('aria-busy');
        setSkeleton(Object.values(summaryEls), false);
      }
    }

    // Ringkasan bulan ini
    function showSummary(summary) {
      summaryEls.spent.textContent = JatahKuStore.formatRupiah(summary.total);
      summaryEls.count.textContent = `${summary.count} Transaksi`;
      summaryEls.remaining.textContent = JatahKuStore.formatRupiah(summary.remaining);
      summaryEls.limit.textContent = summary.limit > 0
        ? `Total limit bulan ini: ${JatahKuStore.formatRupiah(summary.limit)}`
        : 'Limit bulan ini belum diatur';
    }

    // Filter yang sedang dipakai: kata kunci + kategori ('' = Semua)
    const state = { keyword: '', category: '' };
    const emptyText = empty.querySelector('[data-empty-text]');
    const resetButton = empty.querySelector('[data-reset-filter]');
    const filterButtons = createCategoryFilter((category) => {
      state.category = category;
      render();
    });

    // Menampilkan daftar sesuai kata kunci (nama atau kategori) dan tombol kategori
    function render() {
      const keyword = state.keyword.trim().toLowerCase();
      filterButtons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.category === state.category));
      });
      // Selama data belum ada (masih loading atau gagal), skeleton/error tetap tampil
      if (!isLoaded) return;

      const filtered = transactions.filter((item) =>
        (!state.category || item.category === state.category) &&
        (!keyword ||
          item.name.toLowerCase().includes(keyword) ||
          item.category.toLowerCase().includes(keyword))
      );

      list.replaceChildren(...filtered.map(createTransactionCard));
      list.hidden = filtered.length === 0;

      if (transactions.length === 0) {
        emptyText.textContent = 'Belum ada pengeluaran. Yuk, catat pengeluaran pertamamu!';
        resetButton.hidden = true;
        empty.hidden = false;
      } else if (filtered.length === 0) {
        emptyText.textContent = describeEmptyResult(state);
        resetButton.hidden = false;
        empty.hidden = false;
      } else {
        empty.hidden = true;
      }
    }

    // Tombol Reset mengosongkan pencarian dan kembali ke kategori "Semua"
    resetButton.addEventListener('click', () => {
      state.keyword = '';
      state.category = '';
      search.value = '';
      render();
      search.focus();
    });

    search.addEventListener('input', () => {
      state.keyword = search.value;
      render();
    });

    load();
  }

  /* ---------- Filter kategori (halaman Riwayat) ---------- */
  // Sama dengan pilihan kategori di form Catat dan Edit
  const CATEGORIES = ['Makanan', 'Transportasi', 'Belanja', 'Hiburan', 'Tagihan', 'Kesehatan', 'Pendidikan', 'Lainnya'];

  // Membuat tombol "Semua" + satu tombol per kategori, lalu mengembalikan daftar tombolnya
  function createCategoryFilter(onSelect) {
    const container = document.querySelector('[data-category-filter]');
    const buttons = ['', ...CATEGORIES].map((category) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'category-filter__chip';
      button.dataset.category = category;
      button.textContent = category || 'Semua';
      button.setAttribute('aria-pressed', String(category === ''));
      button.addEventListener('click', () => onSelect(category));
      return button;
    });

    container.replaceChildren(...buttons);
    return buttons;
  }

  function describeEmptyResult({ keyword, category }) {
    const parts = [];
    if (keyword.trim()) parts.push(`"${keyword.trim()}"`);
    if (category) parts.push(`di kategori ${category}`);
    return `Yah, pengeluaran ${parts.join(' ')} tidak ditemukan.`;
  }

  /* ---------- Pop-up modal (Konfirmasi Hapus) ---------- */
  function initModals() {
    let lastTrigger = null;

    function openModal(modal, trigger) {
      lastTrigger = trigger || null;
      modal.classList.add('is-open');
      document.body.classList.add('is-locked');
      const firstButton = modal.querySelector('button');
      if (firstButton) firstButton.focus();
    }

    function closeModal(modal) {
      modal.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
      const modal = document.getElementById(trigger.dataset.openModal);
      if (modal) trigger.addEventListener('click', () => openModal(modal, trigger));
    });

    document.querySelectorAll('.modal').forEach((modal) => {
      // Tombol Batal dan area gelap di luar kartu menutup modal
      modal.querySelectorAll('[data-close-modal]').forEach((element) => {
        element.addEventListener('click', () => closeModal(modal));
      });

      modal.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          closeModal(modal);
          return;
        }
        if (event.key !== 'Tab') return;

        // Fokus keyboard tetap berputar di dalam modal
        const focusable = modal.querySelectorAll('button, a[href], input, select');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });
    });
  }

  /* ---------- Detail & Edit: ambil pengeluaran dari ?id= di alamat ---------- */
  async function getTransactionFromUrl() {
    const id = new URLSearchParams(window.location.search).get('id');
    return id ? JatahKuStore.getTransaction(id) : null;
  }

  function showNotFound() {
    document.querySelector('[data-found]').hidden = true;
    document.querySelector('[data-not-found]').hidden = false;
  }

  /* ---------- Halaman Detail Pengeluaran ---------- */
  function initDetailPage() {
    const card = document.querySelector('[data-found]');
    const values = [...card.querySelectorAll('[data-detail]')];
    let item = null;

    async function load() {
      card.hidden = false;
      card.classList.add('is-loading');
      setSkeleton(values, true);

      try {
        item = await getTransactionFromUrl();
        if (!item) {
          showNotFound();
          return;
        }

        card.querySelector('[data-detail="name"]').textContent = item.name;
        card.querySelector('[data-detail="amount"]').textContent = JatahKuStore.formatRupiah(item.amount);
        card.querySelector('[data-detail="category"]').textContent = item.category;
        card.querySelector('[data-detail="date"]').textContent = JatahKuStore.formatDate(item.date);
        card.querySelector('[data-edit-link]').href = `edit.html?id=${encodeURIComponent(item.id)}`;
      } catch (error) {
        card.hidden = true;
        showLoadError(card, error, load);
      } finally {
        card.classList.remove('is-loading');
        setSkeleton(values, false);
      }
    }

    // Tombol "Ya, Hapus" di dalam modal
    const confirmDelete = document.querySelector('[data-confirm-delete]');
    confirmDelete.addEventListener('click', async () => {
      if (!item || confirmDelete.disabled) return;

      const unlock = lockButton(confirmDelete, 'Menghapus...');
      try {
        await JatahKuStore.deleteTransaction(item.id);
        // replace(): halaman detail pengeluaran yang sudah dihapus tidak bisa dibuka lagi lewat Back
        window.location.replace('riwayat.html?status=terhapus');
      } catch (error) {
        showSaveError('Pengeluaran belum terhapus.', error);
        unlock();
      }
    });

    load();
  }

  /* ---------- Halaman Edit Pengeluaran ---------- */
  function initEditPage() {
    const section = document.querySelector('[data-found]');
    const form = document.getElementById('expense-form');
    const submit = form.querySelector('[type="submit"]');
    let item = null;
    let detailUrl = '';
    clearErrorOnInput(form);

    async function load() {
      section.hidden = false;
      form.classList.add('is-loading');
      submit.disabled = true;

      try {
        item = await getTransactionFromUrl();
        if (!item) {
          showNotFound();
          return;
        }

        detailUrl = `detail.html?id=${encodeURIComponent(item.id)}`;
        document.querySelectorAll('[data-detail-link]').forEach((link) => {
          link.href = detailUrl;
        });

        // Isi form dengan data lama
        form.elements.name.value = item.name;
        form.elements.amount.value = item.amount;
        form.elements.category.value = item.category;
        form.elements.date.value = item.date;
        submit.disabled = false;
      } catch (error) {
        section.hidden = true;
        showLoadError(section, error, load);
      } finally {
        form.classList.remove('is-loading');
      }
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!item || submit.disabled || !validateExpenseForm(form)) return;

      const unlock = lockButton(submit, 'Menyimpan...');
      try {
        await JatahKuStore.updateTransaction(item.id, readExpenseForm(form));
        // replace(): tombol Back tidak membuka lagi form edit yang sudah terkirim (Issue #5)
        window.location.replace(`${detailUrl}&status=diperbarui`);
      } catch (error) {
        showSaveError('Perubahan belum tersimpan.', error);
        unlock();
      }
    });

    load();
  }

  /* ---------- Halaman Atur Limit ---------- */
  // "2026-12" -> "Desember 2026"
  function formatMonth(value) {
    const [year, month] = value.split('-').map(Number);
    return new Date(year, month - 1, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  }

  function initAturLimitPage() {
    const form = document.getElementById('limit-form');
    const month = form.elements.month;
    const amount = form.elements.amount;
    const currentInfo = document.querySelector('[data-limit-current]');
    const submit = form.querySelector('[type="submit"]');
    const formCard = form.closest('.form-card');
    const amountGroup = amount.closest('.form-group');
    let errorBox = null;

    // Tampilkan limit yang sudah tersimpan untuk bulan yang dipilih
    async function loadLimit() {
      if (errorBox) errorBox.remove();
      if (!month.value) {
        currentInfo.textContent = '';
        amount.value = '';
        return;
      }

      currentInfo.textContent = 'Memuat limit...';
      setSkeleton([currentInfo], true);
      amountGroup.classList.add('is-loading');
      submit.disabled = true;

      try {
        const limit = await JatahKuStore.getLimit(month.value);
        currentInfo.textContent = limit > 0
          ? `Limit ${formatMonth(month.value)} saat ini: ${JatahKuStore.formatRupiah(limit)}`
          : `Limit ${formatMonth(month.value)} belum diatur`;
        amount.value = limit > 0 ? limit : '';
      } catch (error) {
        currentInfo.textContent = '';
        errorBox = showLoadError(formCard, error, loadLimit);
      } finally {
        setSkeleton([currentInfo], false);
        amountGroup.classList.remove('is-loading');
        submit.disabled = false;
      }
    }

    month.value = JatahKuStore.currentMonth();
    loadLimit();
    month.addEventListener('change', loadLimit);
    clearErrorOnInput(form);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const isValid = markInvalidFields([
        [month, month.value !== ''],
        [amount, isValidAmount(amount.value)],
      ]);
      if (!isValid || submit.disabled) return;

      const unlock = lockButton(submit, 'Menyimpan...');
      try {
        const saved = Number(amount.value);
        await JatahKuStore.setLimit(month.value, saved);
        currentInfo.textContent = `Limit ${formatMonth(month.value)} saat ini: ${JatahKuStore.formatRupiah(saved)}`;
        showToast(`Limit ${formatMonth(month.value)} berhasil disimpan.`);
      } catch (error) {
        showSaveError('Limit belum tersimpan.', error);
      } finally {
        unlock();
      }
    });
  }

  /* ---------- Halaman Profile ---------- */
  function initProfilePage(user) {
    const form = document.getElementById('profile-form');
    const nameInput = form.elements.name;
    nameInput.value = user.name;
    clearErrorOnInput(form);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const newName = nameInput.value.trim();
      if (!markInvalidFields([[nameInput, newName !== '']])) return;

      JatahKuStore.updateCurrentUserName(newName);
      fillUserName(JatahKuStore.getCurrentUser());
      showToast(NOTICES['profil-tersimpan']);
    });
  }

  /* ---------- Jalankan sesuai halaman ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavToggle();
    initModals();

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

      fillUserName(user);
      initLogoutButtons();

      showStatusNotice();

      const pages = {
        beranda: initBerandaPage,
        catat: initCatatPage,
        riwayat: initRiwayatPage,
        detail: initDetailPage,
        edit: initEditPage,
        'atur-limit': initAturLimitPage,
        profile: initProfilePage,
      };

      // Sebagian halaman sekarang async (menunggu Supabase), jadi error-nya ditangkap di sini
      Promise.resolve(pages[page](user)).catch((error) => {
        console.error('[JatahKu]', error);
      });
    }
  });
})();