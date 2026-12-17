import type { SearchableItem } from './types.js';

export const SCHOOL_WHATSAPP_NUMBER = '6285770054232';

export const SEARCHABLE_ITEMS: readonly SearchableItem[] = [
  {
    label: 'Artikel dan berita sekolah: visitasi akreditasi, Pramuka, dan kegiatan siswa',
    target: 'artikel.html',
    tag: 'Artikel',
  },
  {
    label: 'PPDB 2027/2028: Gelombang 1 Desember 2026–Maret 2027, Gelombang 2 April–Juni 2027',
    target: 'ppdb.html#jadwal-ppdb',
    tag: 'PPDB',
  },
  {
    label: 'Syarat PPDB: KK, Akte Kelahiran, 3 pas foto 3×4, biaya Rp 50.000',
    target: 'ppdb.html#jadwal-syarat',
    tag: 'PPDB',
  },
  {
    label: 'Kurikulum Merdeka, pembelajaran mendalam, Dhuha, Tadarus, Kitab Kuning, OSIS',
    target: '#program-unggulan',
    tag: 'Program',
  },
  {
    label: 'Prestasi: Pramuka Garuda, Terbaik III Putri LT II, Juara III Futsal Kecamatan, Karate',
    target: '#prestasi',
    tag: 'Prestasi',
  },
  {
    label: 'Ekstrakurikuler: Pramuka, Karate, Futsal, Panahan, Hadroh',
    target: '#ekstrakurikuler',
    tag: 'Ekskul',
  },
  {
    label: 'Tentang SMP Islam Attaufiq, akreditasi B (Baik), NPSN 20270061',
    target: '#tentang',
    tag: 'Profil',
  },
  {
    label: 'Kontak sekolah 0857-7005-4232 dan 0812-9330-2700, alamat Megamendung',
    target: '#kontak',
    tag: 'Kontak',
  },
];
