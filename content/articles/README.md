# Artikel / Berita SMP Islam Attaufiq

## Cara menambahkan artikel baru

Setiap artikel memiliki **tiga file Markdown terpisah**, satu file untuk setiap bahasa. Gunakan slug yang sama agar berkasnya ditampilkan sebagai satu artikel dengan pilihan bahasa:

- `nama-artikel.id.md` untuk Bahasa Indonesia
- `nama-artikel.en.md` untuk English
- `nama-artikel.ar.md` untuk العربية

Salin masing-masing template (`TEMPLATE.id.md`, `TEMPLATE.en.md`, `TEMPLATE.ar.md`) ke folder ini, lalu gunakan slug yang sama pada ketiganya. Isi judul, ringkasan, dan isi artikel dalam bahasa file tersebut. Pilihan ID/EN/AR di situs akan menampilkan hanya artikel dalam bahasa yang dipilih.

Letakkan foto di `assets/galeri/`, lalu isi `image:` dengan nama file gambarnya. `published` memakai format `YYYY-MM-DD`; `category` dipakai untuk filter menu tiga titik. Semua berkas dengan slug sama wajib memiliki metadata yang sama selain `language`.
