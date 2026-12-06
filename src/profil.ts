import type { SearchableItem } from './types.js';

export type ProfilTabId =
  | 'profil'
  | 'visi-misi'
  | 'sejarah'
  | 'struktur'
  | 'guru'
  | 'sarana'
  | 'kurikulum'
  | 'akreditasi'
  | 'galeri'
  | 'dokumen';

export interface ProfilTabDetail {
  readonly id: ProfilTabId;
  readonly title: string;
  readonly subtitle: string;
  readonly points: readonly string[];
}

const PROFIL_TAB_DETAILS: Record<ProfilTabId, ProfilTabDetail> = {
  profil: {
    id: 'profil',
    title: 'Ringkasan Profil Sekolah',
    subtitle: 'Identitas resmi dan komitmen pendidikan SMP Islam Attaufiq Kab. Bogor.',
    points: [
      'NPSN: 20270061 | NSS: 202020203512 | Status Akreditasi: Baik',
      'Alamat: Kp. Cikatapis RT 004/005, Desa Pasir Angin, Kec. Megamendung, Kab. Bogor',
      'Memadukan kurikulum nasional, pembiasaan ibadah harian, dan literasi teknologi komputer',
    ],
  },
  'visi-misi': {
    id: 'visi-misi',
    title: 'Visi & Misi Sekolah',
    subtitle: 'Arah pembinaan karakter Islami, prestasi akademik, dan wawasan teknologi.',
    points: [
      'Visi: Terwujudnya peserta didik yang beriman, berakhlakul karimah, berprestasi, berwawasan teknologi, serta peduli terhadap lingkungan.',
      'Pembiasaan Shalat Dhuha, Tadarus Al-Qur’an, Kitab Kuning, dan Pembacaan Maulid.',
      'Pengembangan prestasi melalui OSIS, Pramuka, Karate, Futsal, Panahan, dan Hadroh.',
    ],
  },
  sejarah: {
    id: 'sejarah',
    title: 'Sejarah Singkat',
    subtitle: 'Perjalanan berdirinya SMP Islam Attaufiq sebagai lembaga pendidikan Islam unggulan.',
    points: [
      'Didirikan untuk menjawab kebutuhan masyarakat Megamendung akan SMP Islam yang berkualitas dan terjangkau.',
      'Terus berkembang dengan fasilitas ruang belajar nyaman, laboratorium komputer, dan kegiatan ekstrakurikuler aktif.',
      'Dipercaya masyarakat sebagai sekolah berkarakter Islami dengan lulusan berprestasi.',
    ],
  },
  struktur: {
    id: 'struktur',
    title: 'Struktur Organisasi',
    subtitle: 'Kepemimpinan dan tata kelola sekolah yang profesional dan amanah.',
    points: [
      'Kepala Sekolah & Wakil Kepala Sekolah Bidang Kurikulum, Kesiswaan, dan Sarana Prasarana',
      'Koordinator Keagamaan & Pembina OSIS / Ekstrakurikuler',
      'Panitia PPDB 2027–2028: Ibu Siti Nurmilah, Lc & Bpk. M. Teguh A, S.Pd.',
    ],
  },
  guru: {
    id: 'guru',
    title: 'Guru & Tenaga Kependidikan',
    subtitle: 'Pendidik berdedikasi, kompeten di bidangnya, dan menjadi teladan akhlak.',
    points: [
      'Tenaga pengajar lulusan S1/S2 sesuai bidang studi (PAI, Matematika, IPA, Bahasa, TIK)',
      'Pembimbing khusus Tadarus Al-Qur’an, Kitab Kuning, Bahasa Inggris & Bahasa Arab',
      'Pelatih profesional untuk Pramuka, Karate, Futsal, Panahan, dan Hadroh',
    ],
  },
  sarana: {
    id: 'sarana',
    title: 'Sarana & Prasarana',
    subtitle: 'Lingkungan belajar bersih, asri, dan mendukung pembelajaran abad 21.',
    points: [
      'Ruang kelas nyaman dengan sirkulasi udara baik dan lingkungan hijau',
      'Laboratorium Komputer (Gratis biaya lab 100% untuk Gelombang 1 & 50% untuk Gelombang 2)',
      'Mushola sekolah, lapangan olahraga serbaguna, dan perpustakaan',
    ],
  },
  kurikulum: {
    id: 'kurikulum',
    title: 'Kurikulum & Program Unggulan',
    subtitle: 'Integrasi Kurikulum Nasional dengan penguatan keislaman dan teknologi.',
    points: [
      'Program Harian: Shalat Dhuha berjamaah dan Tadarus Al-Qur’an',
      'Program Keislaman: Kitab Kuning dan Pembacaan Maulid',
      'Program Keterampilan: Teknologi Komputer, Bahasa Inggris & Arab, Outing Class & Berenang, Festival Education',
    ],
  },
  akreditasi: {
    id: 'akreditasi',
    title: 'Akreditasi & Legalitas',
    subtitle: 'Terdaftar resmi di Kementerian Pendidikan Dasar dan Menengah.',
    points: [
      'Status Akreditasi: Baik',
      'Nomor Pokok Sekolah Nasional (NPSN): 20270061',
      'Nomor Statistik Sekolah (NSS): 202020203512',
    ],
  },
  galeri: {
    id: 'galeri',
    title: 'Galeri Kegiatan Sekolah',
    subtitle: 'Dokumentasi aktivitas belajar, ibadah, dan prestasi siswa.',
    points: [
      'Kegiatan Pramuka Garuda Penggalang & LT. II Pramuka',
      'Latihan rutin Karate, Futsal, Panahan, dan Hadroh',
      'Outing Class, Berenang, serta Festival Education tahunan',
    ],
  },
  dokumen: {
    id: 'dokumen',
    title: 'Dokumen & Persyaratan PPDB',
    subtitle: 'Panduan dokumen administrasi bagi calon peserta didik baru.',
    points: [
      'Fotocopy Kartu Keluarga (KK) dan Akte Kelahiran',
      'Surat Keterangan Lulus / Ijazah SD/Sederajat',
      'Pass Foto ukuran 3×4 terbaru dan bukti pendaftaran PPDB (Rp 50.000)',
    ],
  },
};

export function initProfilPage(): void {
  const sidebarItems = document.querySelectorAll<HTMLButtonElement>('[data-profil-tab]');
  const detailTitle = document.getElementById('profilDetailTitle');
  const detailSubtitle = document.getElementById('profilDetailSubtitle');
  const detailList = document.getElementById('profilDetailList');

  if (!sidebarItems.length || !detailTitle || !detailSubtitle || !detailList) {
    return;
  }

  const selectTab = (tabId: ProfilTabId): void => {
    const detail = PROFIL_TAB_DETAILS[tabId];
    if (!detail) return;

    sidebarItems.forEach((btn) => {
      const isMatch = btn.dataset.profilTab === tabId;
      btn.classList.toggle('active', isMatch);
    });

    detailTitle.textContent = detail.title;
    detailSubtitle.textContent = detail.subtitle;
    detailList.innerHTML = detail.points.map((point) => `<li><span class="check-dot">✓</span><span>${point}</span></li>`).join('');
  };

  sidebarItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.profilTab as ProfilTabId | undefined;
      if (tabId) {
        selectTab(tabId);
        if (btn.classList.contains('info-mini-card')) {
          document.getElementById('profilDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  });

  // Video Profil Modal
  const videoBtn = document.getElementById('openVideoProfilBtn');
  const videoModal = document.getElementById('videoModal');
  videoBtn?.addEventListener('click', () => {
    if (videoModal) videoModal.hidden = false;
  });

  document.querySelectorAll<HTMLElement>('[data-close-video]').forEach((el) => {
    el.addEventListener('click', () => {
      if (videoModal) videoModal.hidden = true;
    });
  });

  videoModal?.addEventListener('click', (e: MouseEvent) => {
    if (e.target === videoModal) videoModal.hidden = true;
  });
}

// Keep unused import check happy if needed by other modules
export type { SearchableItem };
