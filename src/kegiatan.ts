export type KegiatanTabId =
  | 'beranda-kegiatan'
  | 'kalender'
  | 'agenda'
  | 'rutin'
  | 'akademik'
  | 'keislaman'
  | 'ekskul'
  | 'kompetisi'
  | 'galeri'
  | 'laporan';

interface KegiatanTabInfo {
  readonly title: string;
  readonly subtitle: string;
  readonly points: readonly string[];
}

interface FeaturedSlide {
  readonly title: string;
  readonly schedule: string;
  readonly image: string;
}

const KEGIATAN_TAB_INFO: Record<KegiatanTabId, KegiatanTabInfo> = {
  'beranda-kegiatan': {
    title: 'Ringkasan Kegiatan Sekolah',
    subtitle: 'Ragam kegiatan akademik, keislaman, ekstrakurikuler, dan sosial di SMP Islam Attaufiq.',
    points: [
      '128 total kegiatan terlaksana sepanjang tahun ajaran dengan 24 ajang kompetisi & lomba.',
      'Agenda terdekat: Pembinaan Tahfidz (15 Des), Lomba Futsal (20 Des), dan Bakti Sosial (27 Des).',
    ],
  },
  kalender: {
    title: 'Kalender Kegiatan Desember 2026',
    subtitle: 'Jadwal kegiatan sekolah, event lomba, dan agenda besar.',
    points: [
      '15 Desember 2026: Pembinaan Tahfidz Al-Qur’an (Aula Sekolah, 07.00 – 11.00).',
      '20 Desember 2026: Lomba Futsal Antar Kelas (Lapangan Sekolah, 08.00 – 16.00).',
      '27 Desember 2026: Kegiatan Bakti Sosial (Lingkungan Sekitar Sekolah, 08.00 – 12.00).',
    ],
  },
  agenda: {
    title: 'Agenda & Jadwal Mendatang',
    subtitle: 'Daftar kegiatan terdekat yang wajib diikuti oleh peserta didik.',
    points: [
      'Pembinaan Tahfidz Al-Qur’an — 15 Des 2026 | Aula Sekolah.',
      'Lomba Futsal Antar Kelas — 20 Des 2026 | Lapangan Sekolah.',
      'Kegiatan Bakti Sosial — 27 Des 2026 | Lingkungan Sekitar Sekolah.',
    ],
  },
  rutin: {
    title: 'Kegiatan Rutin Harian & Mingguan',
    subtitle: 'Pembiasaan positif yang membentuk kedisiplinan dan karakter siswa.',
    points: [
      'Shalat Dhuha & Tahfidz Al-Qur’an setiap pagi pukul 07.00 – 07.30.',
      'Pembinaan Karakter Islami & Pembacaan Maulid setiap hari Jumat.',
    ],
  },
  akademik: {
    title: 'Kegiatan Akademik',
    subtitle: 'Pengayaan materi pelajaran, literasi, riset pelajar, dan persiapan olimpiade.',
    points: [
      'Literasi & Riset setiap hari Rabu pukul 14.30 – 16.00.',
      'Festival Education tahunan untuk menampilkan karya ilmiah dan proyek siswa.',
    ],
  },
  keislaman: {
    title: 'Kegiatan Keislaman',
    subtitle: 'Penguatan akidah, ibadah, dan akhlakul karimah.',
    points: [
      'Tadarus Al-Qur’an, kajian Kitab Kuning, dan Hadroh sekolah.',
      'Peringatan Hari Besar Islam (PHBI) serta Pesantren Kilat Ramadhan.',
    ],
  },
  ekskul: {
    title: 'Kegiatan Ekstrakurikuler',
    subtitle: 'Latihan rutin setiap Selasa & Kamis pukul 14.30 – 16.00.',
    points: [
      'Pilihan ekstrakurikuler: Pramuka, Karate, Futsal, Panahan, dan Hadroh.',
      'Terbuka untuk seluruh siswa kelas VII, VIII, dan IX.',
    ],
  },
  kompetisi: {
    title: 'Event & Kompetisi',
    subtitle: 'Ajang penyaluran prestasi siswa di tingkat kecamatan hingga kabupaten.',
    points: [
      'Pramuka Garuda Penggalang (11 siswa) & Juara Terbaik III Putri LT. II Pramuka.',
      'Juara II Lomba Futsal dan ujian kenaikan sabuk Karate.',
    ],
  },
  galeri: {
    title: 'Galeri Kegiatan Terbaru',
    subtitle: 'Dokumentasi visual kegiatan siswa SMP Islam Attaufiq.',
    points: [
      'Perkemahan Pramuka, Ekstrakurikuler Karate, Turnamen Futsal, Aksi Peduli Lingkungan, dan Pembinaan Tahfidz.',
    ],
  },
  laporan: {
    title: 'Laporan Kegiatan Sekolah (2026)',
    subtitle: 'Rekapitulasi capaian program kegiatan sepanjang tahun.',
    points: [
      '128 Total Kegiatan | 24 Kompetisi / Lomba | 18 Aksi Sosial | 12 Program Lingkungan.',
    ],
  },
};

const FEATURED_SLIDES: readonly FeaturedSlide[] = [
  {
    title: 'Latihan Rutin Ekstrakurikuler Karate',
    schedule: 'Setiap Selasa & Kamis',
    image: 'assets/ekskul-karate.svg',
  },
  {
    title: 'Perkemahan & Latihan Pramuka',
    schedule: 'Setiap Sabtu & Agenda Khusus',
    image: 'assets/ekskul-pramuka.svg',
  },
  {
    title: 'Turnamen & Latihan Futsal',
    schedule: 'Setiap Kamis Sore',
    image: 'assets/ekskul-futsal.svg',
  },
];

export function initKegiatanPage(): void {
  const triggers = document.querySelectorAll<HTMLElement>('[data-kegiatan-tab]');
  const detailTitle = document.getElementById('kegiatanDetailTitle');
  const detailSubtitle = document.getElementById('kegiatanDetailSubtitle');
  const detailList = document.getElementById('kegiatanDetailList');

  if (!triggers.length || !detailTitle || !detailSubtitle || !detailList) {
    return;
  }

  const selectTab = (tabId: KegiatanTabId): void => {
    const info = KEGIATAN_TAB_INFO[tabId];
    if (!info) return;

    triggers.forEach((el) => {
      el.classList.toggle('active', el.dataset.kegiatanTab === tabId);
    });

    detailTitle.textContent = info.title;
    detailSubtitle.textContent = info.subtitle;
    detailList.innerHTML = info.points
      .map((point) => `<li><span class="check-dot">✓</span><span>${point}</span></li>`)
      .join('');
  };

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      const tabId = el.dataset.kegiatanTab as KegiatanTabId | undefined;
      if (!tabId) return;
      selectTab(tabId);
      if (!el.classList.contains('sidebar-link')) {
        document.getElementById('kegiatanDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Featured Carousel
  let slideIndex = 0;
  const slideTitle = document.getElementById('featuredSlideTitle');
  const slideSchedule = document.getElementById('featuredSlideSchedule');
  const slideImg = document.getElementById('featuredSlideImg') as HTMLImageElement | null;

  const updateSlide = (nextIdx: number): void => {
    slideIndex = (nextIdx + FEATURED_SLIDES.length) % FEATURED_SLIDES.length;
    const slide = FEATURED_SLIDES[slideIndex];
    if (slideTitle) slideTitle.textContent = slide.title;
    if (slideSchedule) slideSchedule.textContent = slide.schedule;
    if (slideImg) slideImg.src = slide.image;
  };

  document.getElementById('featuredPrev')?.addEventListener('click', () => updateSlide(slideIndex - 1));
  document.getElementById('featuredNext')?.addEventListener('click', () => updateSlide(slideIndex + 1));
}
