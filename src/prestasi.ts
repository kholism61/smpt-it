export type PrestasiTabId =
  | 'beranda-prestasi'
  | 'daftar'
  | 'akademik'
  | 'non-akademik'
  | 'keislaman'
  | 'kompetisi'
  | 'siswa'
  | 'pembinaan'
  | 'galeri'
  | 'laporan';

interface PrestasiTabInfo {
  readonly title: string;
  readonly subtitle: string;
  readonly points: readonly string[];
}

interface PrestasiSlide {
  readonly title: string;
  readonly date: string;
}

const PRESTASI_TAB_INFO: Record<PrestasiTabId, PrestasiTabInfo> = {
  'beranda-prestasi': {
    title: 'Ringkasan Prestasi Sekolah',
    subtitle: 'Capaian terbaik siswa SMP Islam Attaufiq di berbagai tingkat.',
    points: [
      '128 Total Prestasi: 52 Akademik, 36 Non Akademik, dan 24 Keislaman.',
      '16 Prestasi Tingkat Provinsi, 7 Tingkat Nasional, dan 2 Tingkat Internasional.',
    ],
  },
  daftar: {
    title: 'Daftar Prestasi Terbaru',
    subtitle: 'Pencapaian resmi siswa SMP Islam Attaufiq tahun 2026.',
    points: [
      'Juara I Lomba Futsal Antar SMP Tingkat Kabupaten Bogor (Okt 2026).',
      'Juara II Olimpiade Sains (IPA) Tingkat Provinsi Jawa Barat (Sep 2026).',
      'Juara III Lomba Tahfidz 5 Juz Tingkat Provinsi (Agu 2026).',
    ],
  },
  akademik: {
    title: 'Prestasi Akademik (52 Capaian)',
    subtitle: 'Olimpiade sains, matematika, literasi, dan karya ilmiah pelajar.',
    points: [
      'Juara II Olimpiade Sains (IPA) Tingkat Provinsi Jawa Barat.',
      'Medali Perak Kompetisi Matematika & Festival Education.',
    ],
  },
  'non-akademik': {
    title: 'Prestasi Non Akademik (36 Capaian)',
    subtitle: 'Olahraga, kepanduan Pramuka, seni bela diri, dan panahan.',
    points: [
      'Juara I Lomba Futsal Antar SMP Tingkat Kabupaten Bogor.',
      'Pramuka Garuda Penggalang (11 siswa) & Juara Terbaik III Putri LT. II Pramuka.',
      'Kenaikan Sabuk Karate & Kejuaraan Panahan Pelajar.',
    ],
  },
  keislaman: {
    title: 'Prestasi Keislaman (24 Capaian)',
    subtitle: 'Musabaqah Tilawatil Qur’an, Tahfidz, dan seni Hadroh.',
    points: [
      'Juara III Lomba Tahfidz 5 Juz Tingkat Provinsi.',
      'Juara I Tahfidz 10 Juz Tingkat Kabupaten & Festival Hadroh.',
    ],
  },
  kompetisi: {
    title: 'Kompetisi & Lomba',
    subtitle: 'Partisipasi aktif di ajang kabupaten, provinsi, hingga nasional.',
    points: [
      '24 kompetisi resmi diikuti sepanjang tahun 2026 dengan tingkat keberhasilan tinggi.',
    ],
  },
  siswa: {
    title: 'Siswa Berprestasi',
    subtitle: 'Profil siswa teladan dan peraih medali SMP Islam Attaufiq.',
    points: [
      'Fahri Ramadhan — Juara I Olimpiade IPA Tingkat Provinsi.',
      'Aisyah Nuraini — Juara I Tahfidz 10 Juz Tingkat Kabupaten.',
      'Rizki Alfarizi — Juara II Futsal Tingkat Provinsi.',
    ],
  },
  pembinaan: {
    title: 'Program Pembinaan Prestasi',
    subtitle: 'Pendampingan intensif bagi siswa berbakat oleh guru pembimbing.',
    points: [
      'Kelas pembinaan olimpiade, latihan rutin tim futsal & karate, serta karantina tahfidz.',
    ],
  },
  galeri: {
    title: 'Galeri Prestasi',
    subtitle: 'Dokumentasi penyerahan piala, medali, dan sertifikat kejuaraan.',
    points: [
      'Dokumentasi tim futsal, peraih medali olimpiade, pramuka garuda, dan tahfidz.',
    ],
  },
  laporan: {
    title: 'Laporan & Statistik Prestasi',
    subtitle: 'Tren peningkatan prestasi 3 tahun terakhir: 34 (2024) → 42 (2025) → 52 (2026).',
    points: [
      'Tersedia dokumen Laporan Prestasi 2026 (PDF, 3.4 MB) dan Rekap Prestasi 3 Tahun (PDF, 2.1 MB).',
    ],
  },
};

const PRESTASI_SLIDES: readonly PrestasiSlide[] = [
  { title: 'Juara I Lomba Futsal Tingkat Kabupaten', date: 'Oktober 2026' },
  { title: 'Juara II Olimpiade Sains (IPA) Provinsi', date: 'September 2026' },
  { title: 'Juara III Lomba Tahfidz 5 Juz Provinsi', date: 'Agustus 2026' },
];

export function initPrestasiPage(): void {
  const triggers = document.querySelectorAll<HTMLElement>('[data-prestasi-tab]');
  const detailTitle = document.getElementById('prestasiDetailTitle');
  const detailSubtitle = document.getElementById('prestasiDetailSubtitle');
  const detailList = document.getElementById('prestasiDetailList');

  if (!triggers.length || !detailTitle || !detailSubtitle || !detailList) {
    return;
  }

  const selectTab = (tabId: PrestasiTabId): void => {
    const info = PRESTASI_TAB_INFO[tabId];
    if (!info) return;

    triggers.forEach((el) => {
      el.classList.toggle('active', el.dataset.prestasiTab === tabId);
    });

    detailTitle.textContent = info.title;
    detailSubtitle.textContent = info.subtitle;
    detailList.innerHTML = info.points
      .map((point) => `<li><span class="check-dot">✓</span><span>${point}</span></li>`)
      .join('');
  };

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      const tabId = el.dataset.prestasiTab as PrestasiTabId | undefined;
      if (!tabId) return;
      selectTab(tabId);
      if (!el.classList.contains('sidebar-link')) {
        document.getElementById('prestasiDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Featured Prestasi Carousel
  let slideIdx = 0;
  const slideTitle = document.getElementById('prestasiSlideTitle');
  const slideDate = document.getElementById('prestasiSlideDate');

  const updateSlide = (nextIdx: number): void => {
    slideIdx = (nextIdx + PRESTASI_SLIDES.length) % PRESTASI_SLIDES.length;
    const slide = PRESTASI_SLIDES[slideIdx];
    if (slideTitle) slideTitle.textContent = slide.title;
    if (slideDate) slideDate.textContent = slide.date;
  };

  document.getElementById('prestasiPrev')?.addEventListener('click', () => updateSlide(slideIdx - 1));
  document.getElementById('prestasiNext')?.addEventListener('click', () => updateSlide(slideIdx + 1));

  document.querySelectorAll<HTMLButtonElement>('[data-download-prestasi]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectTab('laporan');
      detailTitle.textContent = `Pratinjau ${btn.dataset.downloadPrestasi ?? 'Laporan Prestasi'}`;
      document.getElementById('prestasiDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}
