export type ProgramTabId =
  | 'beranda-program'
  | 'unggulan'
  | 'akademik'
  | 'keislaman'
  | 'karakter'
  | 'literasi'
  | 'teknologi'
  | 'lingkungan'
  | 'minat-bakat'
  | 'kemitraan';

export interface ProgramTabInfo {
  readonly id: ProgramTabId;
  readonly title: string;
  readonly subtitle: string;
  readonly points: readonly string[];
}

const PROGRAM_TAB_INFO: Record<ProgramTabId, ProgramTabInfo> = {
  'beranda-program': {
    id: 'beranda-program',
    title: 'Ringkasan Program Sekolah',
    subtitle: 'Rangkaian program pendidikan terintegrasi di SMP Islam Attaufiq.',
    points: [
      'Memadukan Akademik Berkualitas, Pembinaan Keislaman, dan Literasi Teknologi.',
      'Program unggulan harian: Shalat Dhuha, Tahfidz/Tadarus Al-Qur’an, Kitab Kuning, dan Kelas Digital.',
      'Pembinaan minat & bakat melalui OSIS, Pramuka, Karate, Futsal, Panahan, dan Hadroh.',
    ],
  },
  unggulan: {
    id: 'unggulan',
    title: 'Program Unggulan SMP Islam Attaufiq',
    subtitle: 'Lima pilar unggulan yang membentuk generasi beriman dan berdaya saing.',
    points: [
      'Tahfidz & Tadarus Al-Qur’an setiap pagi (07.00 – 07.30) sebelum pelajaran dimulai.',
      'Kelas Teknologi Digital dengan fasilitas Lab Komputer (Gratis biaya lab 100% Gelombang 1).',
      'Sains & Riset Pelajar, Sekolah Ramah Lingkungan, dan Pembinaan Prestasi lomba.',
    ],
  },
  akademik: {
    id: 'akademik',
    title: 'Program Akademik Berkualitas',
    subtitle: 'Penguatan kompetensi inti sesuai Kurikulum Nasional dan persiapan olimpiade.',
    points: [
      'Pembelajaran aktif pada mata pelajaran Matematika, IPA, IPS, Bahasa Indonesia, dan Bahasa Inggris.',
      'Klinik belajar dan pendampingan prestasi akademik siswa.',
      'Evaluasi berkala dan laporan perkembangan belajar kepada orang tua.',
    ],
  },
  keislaman: {
    id: 'keislaman',
    title: 'Program Keislaman',
    subtitle: 'Pembiasaan ibadah dan penguatan akidah akhlak dalam keseharian siswa.',
    points: [
      'Shalat Dhuha dan Dzuhur berjamaah, serta Tadarus Al-Qur’an rutin.',
      'Kajian Kitab Kuning dasar dan Pembacaan Maulid Nabi setiap hari Jumat.',
      'Peringatan Hari Besar Islam (PHBI) dan Pesantren Kilat Ramadhan.',
    ],
  },
  karakter: {
    id: 'karakter',
    title: 'Pembinaan Karakter Islami',
    subtitle: 'Membentuk siswa yang disiplin, mandiri, santun, dan bertanggung jawab.',
    points: [
      'Pembinaan karakter setiap Jumat pagi (07.00 – 08.00) bersama wali kelas dan guru BK.',
      'Pelatihan kepemimpinan siswa melalui Organisasi Siswa Intra Sekolah (OSIS).',
      'Budaya 5S (Senyum, Salam, Sapa, Sopan, Santun) di lingkungan sekolah.',
    ],
  },
  literasi: {
    id: 'literasi',
    title: 'Literasi & Riset Pelajar',
    subtitle: 'Menumbuhkan budaya membaca, menulis, dan berpikir ilmiah sejak dini.',
    points: [
      'Kegiatan Literasi & Riset rutin setiap Rabu sore (14.30 – 16.00).',
      'Pojok baca kelas, resensi buku, dan praktik eksperimen sains sederhana.',
      'Ajang Festival Education untuk menampilkan karya tulis dan proyek siswa.',
    ],
  },
  teknologi: {
    id: 'teknologi',
    title: 'Teknologi & Digital',
    subtitle: 'Membekali siswa dengan keterampilan komputer dan literasi digital abad 21.',
    points: [
      'Praktikum komputer terstruktur: pengolahan dokumen, presentasi, dan dasar pemrograman.',
      'Edukasi etika digital, keamanan internet, dan pemanfaatan teknologi untuk belajar.',
      'Dukungan Lab Komputer modern dengan promo gratis biaya lab bagi pendaftar PPDB.',
    ],
  },
  lingkungan: {
    id: 'lingkungan',
    title: 'Program Peduli Lingkungan',
    subtitle: 'Menciptakan budaya sekolah hijau, bersih, dan sehat (Adiwiyata).',
    points: [
      'Gerakan Jumat Bersih, pemilahan sampah, dan penghijauan taman sekolah.',
      'Outing Class & Berenang untuk mengenalkan ekologi dan kebugaran jasmani.',
      'Pembiasaan hemat energi dan bebas sampah plastik di lingkungan kelas.',
    ],
  },
  'minat-bakat': {
    id: 'minat-bakat',
    title: 'Pengembangan Minat & Bakat',
    subtitle: 'Wadah ekspresi dan prestasi non-akademik setiap Selasa & Kamis (14.30 – 16.00).',
    points: [
      'Ekstrakurikuler pilihan: Pramuka, Karate, Futsal, Panahan, dan Hadroh.',
      'Prestasi nyata: Pramuka Garuda Penggalang (11 siswa), Juara LT. II, Juara II Futsal, dan Kenaikan Sabuk Karate.',
    ],
  },
  kemitraan: {
    id: 'kemitraan',
    title: 'Kemitraan & Kunjungan Edukatif',
    subtitle: 'Memperluas wawasan siswa melalui kolaborasi dan studi lapangan.',
    points: [
      'Outing Class edukatif ke museum, pusat sains, dan sentra lingkungan.',
      'Kolaborasi bersama orang tua/komite sekolah dan lembaga pendidikan sekitar Megamendung.',
    ],
  },
};

export function initProgramPage(): void {
  const triggers = document.querySelectorAll<HTMLElement>('[data-program-tab]');
  const detailTitle = document.getElementById('programDetailTitle');
  const detailSubtitle = document.getElementById('programDetailSubtitle');
  const detailList = document.getElementById('programDetailList');

  if (!triggers.length || !detailTitle || !detailSubtitle || !detailList) {
    return;
  }

  const selectTab = (tabId: ProgramTabId): void => {
    const info = PROGRAM_TAB_INFO[tabId];
    if (!info) return;

    triggers.forEach((el) => {
      el.classList.toggle('active', el.dataset.programTab === tabId);
    });

    detailTitle.textContent = info.title;
    detailSubtitle.textContent = info.subtitle;
    detailList.innerHTML = info.points
      .map((point) => `<li><span class="check-dot">✓</span><span>${point}</span></li>`)
      .join('');
  };

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      const tabId = el.dataset.programTab as ProgramTabId | undefined;
      if (!tabId) return;
      selectTab(tabId);
      if (!el.classList.contains('sidebar-link')) {
        document.getElementById('programDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}
