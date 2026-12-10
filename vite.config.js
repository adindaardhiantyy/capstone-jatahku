import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = dirname(fileURLToPath(import.meta.url));

// JatahKu punya banyak halaman HTML. Semua didaftarkan di sini
// supaya ikut ter-build; kalau tidak, halaman di pages/ jadi 404.
const pages = [
  'login',
  'register',
  'beranda',
  'riwayat',
  'catat',
  'detail',
  'edit',
  'atur-limit',
  'profile',
];

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        ...Object.fromEntries(
          pages.map((name) => [name, resolve(root, `pages/${name}.html`)])
        ),
      },
    },
  },
});
