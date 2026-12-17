import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        profil: resolve(process.cwd(), 'profil.html'),
        ppdb: resolve(process.cwd(), 'ppdb.html'),
        program: resolve(process.cwd(), 'program.html'),
        kegiatan: resolve(process.cwd(), 'kegiatan.html'),
        prestasi: resolve(process.cwd(), 'prestasi.html'),
        informasi: resolve(process.cwd(), 'informasi.html'),
        artikel: resolve(process.cwd(), 'artikel.html'),
      },
    },
  },
});
