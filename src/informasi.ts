export type InformasiTabId =
  | 'beranda-informasi'
  | 'pengumuman'
  | 'berita'
  | 'agenda'
  | 'kalender'
  | 'surat'
  | 'ppdb'
  | 'beasiswa'
  | 'kontak'
  | 'faq';

interface InformasiTabInfo {
  readonly title: string;
  readonly subtitle: string;
  readonly points: readonly string[];
}

const INFORMASI_TAB_INFO: Record<InformasiTabId, InformasiTabInfo> = {
  'beranda-informasi': {
    title: 'Pusat Informasi Resmi Sekolah',
    subtitle: 'Pengumuman, berita terbaru, kalender akademik, unduhan resmi, dan layanan kontak.',
    points: [
      'Pengumuman terbaru: Jadwal UAS 2026/2027 (01 Des 2026) & Pembagian Kelas Semester Genap.',
      'Layanan kontak resmi: Ibu Siti Nurmilah, Lc (0857-7005-4232) & Bpk M. Teguh A, S.Pd. (0812-9330-2700).',
    ],
  },
  pengumuman: {
    title: 'Pengumuman Resmi Sekolah',
    subtitle: 'Informasi penting untuk seluruh siswa dan orang tua/wali murid.',
    points: [
      'Jadwal Ujian Akhir Semester (UAS) Tahun Pelajaran 2026/2027 — 01 Des 2026.',
      'Pembagian Kelas Semester Genap — 28 Nov 2026.',
      'Informasi Daftar Ulang PPDB Gelombang 1 — 25 Nov 2026.',
    ],
  },
  berita: {
    title: 'Berita & Kegiatan Terbaru',
    subtitle: 'Liputan prestasi dan aktivitas siswa SMP Islam Attaufiq.',
    points: [
      'Siswa SMP Islam Attaufiq Raih Juara I Olimpiade Sains Tingkat Kabupaten (20 Nov 2026).',
      'Aksi Peduli Lingkungan: Siswa Gelar Program "Satu Siswa Satu Pohon" (14 Nov 2026).',
      'Kegiatan Pembinaan Tahfidz Al-Qur’an Semester Ganjil (10 Nov 2026).',
    ],
  },
  agenda: {
    title: 'Agenda Sekolah',
    subtitle: 'Agenda akademik, keislaman, dan kegiatan kesiswaan terdekat.',
    points: [
      'Awal Semester Genap: 4 Januari 2027.',
      'Pekan Ulangan Harian: 8 – 12 Februari 2027.',
    ],
  },
  kalender: {
    title: 'Kalender Akademik 2026/2027',
    subtitle: 'Jadwal resmi kegiatan belajar mengajar dan evaluasi.',
    points: [
      'Awal Semester Genap: 4 Jan 2027 | Pekan Ulangan Harian: 8 – 12 Feb 2027.',
      'Ujian Tengah Semester: 15 – 19 Mar 2027 | Ujian Akhir Semester: 7 – 11 Jun 2027.',
      'Pembagian Raport: 18 Juni 2027.',
    ],
  },
  surat: {
    title: 'Surat Edaran & Pusat Unduhan',
    subtitle: 'Dokumen resmi yang dapat diunduh oleh orang tua dan siswa.',
    points: [
      'Kalender Akademik 2026/2027 (PDF, 1.8 MB).',
      'Tata Tertib Siswa (PDF, 2.1 MB) & Formulir Permohonan Surat (PDF, 0.9 MB).',
    ],
  },
  ppdb: {
    title: 'Informasi PPDB 2027/2028',
    subtitle: 'Pendaftaran peserta didik baru Gelombang 1 & Gelombang 2.',
    points: [
      'Gelombang 1 (Des 2026 – Maret 2027): 100% Gratis Biaya Lab Komputer.',
      'Gelombang 2 (April – Juni 2027): 50% Gratis Biaya Lab Komputer.',
    ],
  },
  beasiswa: {
    title: 'Info Beasiswa Pendidikan',
    subtitle: 'Dukungan keringanan biaya bagi siswa berprestasi dan kurang mampu.',
    points: [
      'Beasiswa Prestasi Akademik & Non-Akademik bagi peraih juara tingkat kabupaten/provinsi.',
      'Program bantuan pendidikan dan gratis biaya Lab Komputer untuk pendaftar awal.',
    ],
  },
  kontak: {
    title: 'Layanan Informasi & Kontak',
    subtitle: 'Hubungi sekretariat SMP Islam Attaufiq pada jam kerja.',
    points: [
      'Alamat: Kp. Cikatapis, RT 004/005, Desa Pasir Angin, Kec. Megamendung, Kab. Bogor.',
      'WhatsApp: 0857-7005-4232 (Ibu Siti Nurmilah, Lc) | 0812-9330-2700 (Bpk M. Teguh A, S.Pd.).',
      'Email: info@smpislamattaufiq.sch.id',
    ],
  },
  faq: {
    title: 'FAQ (Tanya Jawab)',
    subtitle: 'Pertanyaan yang sering diajukan seputar informasi sekolah.',
    points: [
      'Bagaimana cara mengunduh Kalender Akademik? Klik dokumen di Pusat Unduhan atau hubungi TU.',
      'Di mana lokasi sekolah? Kp. Cikatapis, Desa Pasir Angin, Kec. Megamendung, Kab. Bogor.',
    ],
  },
};

export function initInformasiPage(): void {
  const triggers = document.querySelectorAll<HTMLElement>('[data-info-tab]');
  const detailTitle = document.getElementById('informasiDetailTitle');
  const detailSubtitle = document.getElementById('informasiDetailSubtitle');
  const detailList = document.getElementById('informasiDetailList');

  if (!triggers.length || !detailTitle || !detailSubtitle || !detailList) {
    return;
  }

  const selectTab = (tabId: InformasiTabId): void => {
    const info = INFORMASI_TAB_INFO[tabId];
    if (!info) return;

    triggers.forEach((el) => {
      el.classList.toggle('active', el.dataset.infoTab === tabId);
    });

    detailTitle.textContent = info.title;
    detailSubtitle.textContent = info.subtitle;
    detailList.innerHTML = info.points
      .map((point) => `<li><span class="check-dot">✓</span><span>${point}</span></li>`)
      .join('');
  };

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      const tabId = el.dataset.infoTab as InformasiTabId | undefined;
      if (!tabId) return;
      selectTab(tabId);
      if (!el.classList.contains('sidebar-link')) {
        document.getElementById('informasiDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-download-info]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectTab('surat');
      detailTitle.textContent = `Pratinjau ${btn.dataset.downloadInfo ?? 'Dokumen Resmi'}`;
      document.getElementById('informasiDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}
