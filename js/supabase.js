/* =========================================================
   JatahKu — supabase.js
   Satu-satunya tempat koneksi ke Supabase dibuat.
   URL dan kunci dibaca dari file .env.local (tidak ikut ke
   GitHub) lewat import.meta.env milik Vite. Di Vercel, isinya
   diisi lewat Settings > Environment Variables.
   ========================================================= */

import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.warn('[JatahKu] VITE_SUPABASE_URL atau VITE_SUPABASE_ANON_KEY belum diisi di .env.local');
}

// Login JatahKu masih memakai localStorage, jadi fitur Auth Supabase tidak dipakai.
export const supabase = url && anonKey
  ? createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;
