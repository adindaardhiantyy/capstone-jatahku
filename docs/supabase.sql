-- =========================================================
-- JatahKu — skema database Supabase (Modul 8)
-- Jalankan seluruh isi file ini di Supabase > SQL Editor.
-- =========================================================

-- Pengeluaran per pengguna. user_id = id akun dari localStorage
-- (akun demo memakai id "demo").
create table transactions (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  name text not null check (char_length(name) between 1 and 60),
  amount bigint not null check (amount > 0),
  category text not null,
  date date not null,
  created_at timestamptz not null default now()
);

-- Limit pengeluaran per bulan, satu baris per pengguna per bulan ("YYYY-MM").
create table limits (
  user_id text not null,
  month text not null,
  amount bigint not null check (amount > 0),
  primary key (user_id, month)
);

-- Row Level Security aktif. Untuk prototipe ini, kunci publishable/anon
-- boleh membaca dan menulis kedua tabel. Kalau nanti memakai Supabase Auth,
-- policy ini sebaiknya dibatasi per pengguna (auth.uid()).
alter table transactions enable row level security;
alter table limits enable row level security;

create policy "prototipe akses penuh" on transactions for all to anon using (true) with check (true);
create policy "prototipe akses penuh" on limits for all to anon using (true) with check (true);

grant select, insert, update, delete on transactions to anon;
grant select, insert, update, delete on limits to anon;

-- Data contoh untuk akun demo (admin / admin123)
insert into transactions (user_id, name, amount, category, date) values
  ('demo', 'Makan siang', 25000, 'Makanan', current_date - 1),
  ('demo', 'Ojek ke kampus', 15000, 'Transportasi', current_date - 2),
  ('demo', 'Belanja bulanan', 50000, 'Belanja', current_date - 3),
  ('demo', 'Fotokopi tugas', 8000, 'Pendidikan', current_date - 4),
  ('demo', 'Nonton', 40000, 'Hiburan', current_date - 5);

insert into limits values ('demo', to_char(current_date, 'YYYY-MM'), 2500000);
