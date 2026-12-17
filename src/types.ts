export type InfoCategory = 'PPDB' | 'Program' | 'Prestasi' | 'Ekskul' | 'Profil' | 'Kontak' | 'Artikel';

export interface SearchableItem {
  readonly label: string;
  readonly target: string;
  readonly tag: InfoCategory;
}

export interface PpdbRegistrationData {
  readonly nama: string;
  readonly asalSekolah: string;
  readonly gelombang: string;
  readonly whatsapp: string;
  readonly alamat: string;
  readonly nisn: string;
  readonly tempatTanggalLahir: string;
  readonly jenisKelamin: string;
  readonly orangTua: string;
}
