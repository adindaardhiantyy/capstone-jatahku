/* =========================================================
   JatahKu — storage.js
   - Akun & sesi login: localStorage (sama seperti Modul 7).
   - Pengeluaran & limit bulanan: database Supabase
     (tabel "transactions" dan "limits"), jadi fungsinya async.

   Catatan: ini prototipe. Password disimpan apa adanya di
   browser, jadi jangan dipakai untuk aplikasi sungguhan.
   ========================================================= */

import { supabase } from './supabase.js';

const JatahKuStore = (function () {
  'use strict';

  const KEYS = {
    users: 'jatahku_users',
    session: 'jatahku_session',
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

  /* ---------- Helper Supabase ---------- */
  function db() {
    if (!supabase) {
      throw new Error('Koneksi database belum diatur. Cek isi file .env.local.');
    }
    return supabase;
  }

  // Kalau Supabase mengembalikan error, lempar pesan yang mudah dipahami.
  // Detail aslinya tetap dicatat di Console untuk keperluan debugging.
  function check(error) {
    if (!error) return;
    console.error('[JatahKu] Supabase error:', error);
    throw new Error('Gagal terhubung ke server. Periksa koneksi internet lalu coba lagi.');
  }

  function requireUser() {
    const user = getCurrentUser();
    if (!user) throw new Error('Sesi login sudah berakhir. Silakan login lagi.');
    return user;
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

  /* ---------- Transaksi pengeluaran (tabel "transactions") ---------- */
  // Baris dari database (snake_case) -> objek yang dipakai di tampilan
  function toTransaction(row) {
    return {
      id: row.id,
      userId: row.user_id,
      name: row.name,
      amount: Number(row.amount),
      category: row.category,
      date: row.date,
      createdAt: row.created_at,
    };
  }

  function cleanTransaction(data) {
    return {
      // Sanitasi: buang spasi di awal/akhir dan spasi dobel di tengah
      name: data.name.trim().replace(/\s+/g, ' '),
      amount: Number(data.amount),
      category: data.category,
      date: data.date,
    };
  }

  /* Pengeluaran milik pengguna yang sedang login, terbaru di atas */
  async function getTransactions() {
    const user = requireUser();
    const { data, error } = await db()
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
      .order('created_at', { ascending: false });

    check(error);
    return data.map(toTransaction);
  }

  // id di Supabase berbentuk UUID. Id lain (misalnya dari alamat yang diketik
  // asal) langsung dianggap tidak ditemukan tanpa bertanya ke server.
  const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  async function getTransaction(id) {
    const user = requireUser();
    if (!UUID_PATTERN.test(id || '')) return null;

    const { data, error } = await db()
      .from('transactions')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id);

    check(error);
    return data.length > 0 ? toTransaction(data[0]) : null;
  }

  /* data = { name, amount, category, date } — date format "YYYY-MM-DD" */
  async function addTransaction(data) {
    const user = requireUser();
    const { data: rows, error } = await db()
      .from('transactions')
      .insert({ user_id: user.id, ...cleanTransaction(data) })
      .select();

    check(error);
    return toTransaction(rows[0]);
  }

  async function updateTransaction(id, data) {
    const user = requireUser();
    const { data: rows, error } = await db()
      .from('transactions')
      .update(cleanTransaction(data))
      .eq('id', id)
      .eq('user_id', user.id)
      .select();

    check(error);
    return rows.length > 0;
  }

  async function deleteTransaction(id) {
    const user = requireUser();
    const { data: rows, error } = await db()
      .from('transactions')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)
      .select();

    check(error);
    return rows.length > 0;
  }

  /* ---------- Limit bulanan (tabel "limits") ---------- */
  /* month format "YYYY-MM" */
  function currentMonth() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  async function getLimit(month = currentMonth()) {
    const user = requireUser();
    const { data, error } = await db()
      .from('limits')
      .select('amount')
      .eq('user_id', user.id)
      .eq('month', month);

    check(error);
    return data.length > 0 ? Number(data[0].amount) : 0;
  }

  async function setLimit(month, amount) {
    const user = requireUser();
    const { error } = await db()
      .from('limits')
      .upsert({ user_id: user.id, month, amount: Number(amount) }, { onConflict: 'user_id,month' });

    check(error);
    return true;
  }

  /* Ringkasan satu bulan: total, jumlah transaksi, limit, sisa saldo.
     summarize() menghitung dari data yang sudah diambil, supaya halaman
     yang sudah punya daftar transaksi tidak perlu meminta data dua kali. */
  function summarize(transactions, limit, month = currentMonth()) {
    const list = transactions.filter((item) => item.date.startsWith(month));
    const total = list.reduce((sum, item) => sum + item.amount, 0);

    return {
      total,
      count: list.length,
      limit,
      remaining: limit - total,
    };
  }

  async function getMonthlySummary(month = currentMonth()) {
    const [transactions, limit] = await Promise.all([getTransactions(), getLimit(month)]);
    return summarize(transactions, limit, month);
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
    summarize,
    getMonthlySummary,
    formatRupiah,
    formatDate,
  };
})();

export default JatahKuStore;
