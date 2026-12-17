# Artikel / Berita SMP Islam Attaufiq

## Cara menambahkan artikel

1. Salin `TEMPLATE.md` ke file baru, misalnya `kegiatan-literasi.md`.
2. Isi metadata artikel dan bagian `id`, `ar`, serta `en`.
3. Letakkan foto di `assets/galeri/`, lalu tulis nama file fotonya di `image:`.
4. Simpan dan deploy proyek. Berkas Markdown akan menjadi kartu berita dan halaman baca otomatis.

`published` memakai format `YYYY-MM-DD`. `category` dipakai untuk filter menu tiga titik. `image` harus nama berkas yang ada di `assets/galeri/`.

Jangan menghapus tiga penanda bahasa `## id`, `## ar`, `## en` atau penanda `title:`, `excerpt:`, dan `content:`. Artikel tanpa satu bahasa akan disembunyikan dari pemilih bahasa tersebut.
