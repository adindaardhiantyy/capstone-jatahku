/* =========================================================
   JatahKu — storage.js
   Menyimpan data di localStorage supaya data tetap ada
   saat pengguna pindah halaman atau me-refresh browser.

   Catatan: ini prototipe. Password disimpan apa adanya di
   browser, jadi jangan dipakai untuk aplikasi sungguhan.
   ========================================================= */

const JatahKuStore = (function () {
  'use strict';

  const KEYS = {
    users: 'jatahku_users',
    session: 'jatahku_session',
    transactions: 'jatahku_transactions',
    limits: 'jatahku_limits',
    demoSeeded: 'jatahku_demo_seeded',
  };

  /* Akun demo supaya prototipe bisa langsung dicoba tanpa daftar.
     Login pakai username "admin" (atau email) dan password "admin123". */
  const DEMO_USER = {
    id: 'demo',
    name: 'Admin',
    email: 'admin@jatahku.id',
    password: 'admin123',
  };

  /* ---------- Helper baca/tulis localStorage ---------- */
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  /* ---------- Akun & sesi login ---------- */
  function getUsers() {
    const users = read(KEYS.users, []);
    if (!users.some((user) => user.id === DEMO_USER.id)) {
      users.unshift(DEMO_USER);
    }
    return users;
  }

  function registerUser({ name, email, password }) {
    const users = getUsers();
    const cleanEmail = email.trim().toLowerCase();

    if (users.some((user) => user.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: 'Email sudah terdaftar' };
    }

    const user = { id: createId(), name: name.trim(), email: cleanEmail, password };
    users.push(user);
    write(KEYS.users, users);
    return { ok: true, user };
  }

  /* identifier boleh berupa nama (username) atau email */
  function login(identifier, password) {
    const id = identifier.trim().toLowerCase();
    const user = getUsers().find(
      (item) =>
        (item.name.toLowerCase() === id || item.email.toLowerCase() === id) &&
        item.password === password
    );

    if (!user) return null;
    write(KEYS.session, user.id);
    return user;
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
  }

  function getCurrentUser() {
    const userId = read(KEYS.session, null);
    if (!userId) return null;
    return getUsers().find((user) => user.id === userId) || null;
  }

  function updateCurrentUserName(newName) {
    const current = getCurrentUser();
    if (!current) return false;

    const users = getUsers().map((user) =>
      user.id === current.id ? { ...user, name: newName.trim() } : user
    );
    return write(KEYS.users, users);
  }

  /* ---------- Transaksi pengeluaran ---------- */
  function allTransactions() {
    return read(KEYS.transactions, []);
  }

  /* Pengeluaran milik pengguna yang sedang login, terbaru di atas */
  function getTransactions() {
    const user = getCurrentUser();
    if (!user) return [];

    return allTransactions()
      .filter((item) => item.userId === user.id)
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
  }

  function getTransaction(id) {
    return getTransactions().find((item) => item.id === id) || null;
  }

  /* data = { name, amount, category, date } — date format "YYYY-MM-DD" */
  function addTransaction(data) {
    const user = getCurrentUser();
    if (!user) return null;

    const transaction = {
      id: createId(),
      userId: user.id,
      name: data.name.trim(),
      amount: Number(data.amount),
      category: data.category,
      date: data.date,
      createdAt: Date.now(),
    };

    const list = allTransactions();
    list.push(transaction);
    write(KEYS.transactions, list);
    return transaction;
  }

  function updateTransaction(id, data) {
    const user = getCurrentUser();
    if (!user) return false;

    let found = false;
    const list = allTransactions().map((item) => {
      if (item.id !== id || item.userId !== user.id) return item;
      found = true;
      return {
        ...item,
        name: data.name.trim(),
        amount: Number(data.amount),
        category: data.category,
        date: data.date,
      };
    });

    if (found) write(KEYS.transactions, list);
    return found;
  }

  function deleteTransaction(id) {
    const user = getCurrentUser();
    if (!user) return false;

    const list = allTransactions();
    const next = list.filter((item) => !(item.id === id && item.userId === user.id));
    write(KEYS.transactions, next);
    return next.length !== list.length;
  }

  /* ---------- Limit bulanan ---------- */
  /* month format "YYYY-MM" */
  function currentMonth() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  function getLimit(month = currentMonth()) {
    const user = getCurrentUser();
    if (!user) return 0;
    return read(KEYS.limits, {})[`${user.id}:${month}`] || 0;
  }

  function setLimit(month, amount) {
    const user = getCurrentUser();
    if (!user) return false;

    const limits = read(KEYS.limits, {});
    limits[`${user.id}:${month}`] = Number(amount);
    return write(KEYS.limits, limits);
  }

  /* Ringkasan satu bulan: total, jumlah transaksi, limit, sisa saldo */
  function getMonthlySummary(month = currentMonth()) {
    const list = getTransactions().filter((item) => item.date.startsWith(month));
    const total = list.reduce((sum, item) => sum + item.amount, 0);
    const limit = getLimit(month);

    return {
      total,
      count: list.length,
      limit,
      remaining: limit - total,
    };
  }

  /* ---------- Data contoh untuk akun demo ---------- */
  /* Dipanggil saat akun demo dipakai, supaya Beranda dan Riwayat langsung berisi */
  function prepareDemoData() {
    const user = getCurrentUser();
    if (!user || user.id !== DEMO_USER.id || read(KEYS.demoSeeded, false)) return;

    const month = currentMonth();
    setLimit(month, 2500000);

    const samples = [
      { name: 'Makan dan Minum', amount: 25000, category: 'Makanan', day: '01' },
      { name: 'Transportasi', amount: 15000, category: 'Transportasi', day: '02' },
      { name: 'Belanja Bulanan', amount: 50000, category: 'Belanja', day: '03' },
    ];
    samples.forEach((item) => {
      addTransaction({
        name: item.name,
        amount: item.amount,
        category: item.category,
        date: `${month}-${item.day}`,
      });
    });

    write(KEYS.demoSeeded, true);
  }

  /* ---------- Format tampilan ---------- */
  /* 25000 -> "Rp25.000" */
  function formatRupiah(value) {
    return 'Rp' + Math.round(Number(value) || 0).toLocaleString('id-ID');
  }

  /* "2026-10-28" -> "28 Oktober 2026" */
  function formatDate(isoDate) {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  return {
    registerUser,
    login,
    logout,
    getCurrentUser,
    updateCurrentUserName,
    getTransactions,
    getTransaction,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    currentMonth,
    getLimit,
    setLimit,
    getMonthlySummary,
    prepareDemoData,
    formatRupiah,
    formatDate,
  };
})();

export default JatahKuStore;
