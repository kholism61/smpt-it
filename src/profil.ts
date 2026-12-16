import type { SearchableItem } from './types.js';

export type ProfilTabId = 'profil' | 'visi-misi' | 'sejarah' | 'struktur' | 'guru' | 'sarana' | 'kurikulum' | 'akreditasi' | 'galeri' | 'dokumen';
export interface ProfilTabDetail { readonly id: ProfilTabId; readonly title: string; readonly subtitle: string; readonly points: readonly string[]; readonly paragraph?: string; }

const PROFIL_TAB_DETAILS: Record<ProfilTabId, ProfilTabDetail> = {
  profil: { id: 'profil', title: 'Profil SMP Islam Attaufiq', subtitle: 'Sekolah menengah pertama swasta berbasis Islam di bawah Yayasan Ittihaf Sadatil Muttaqin Al Azizi.', points: [
    'Berlokasi di Kampung Cikatapis, Desa Pasir Angin, Kecamatan Megamendung, Kabupaten Bogor, Jawa Barat, pada kawasan pegunungan sekitar 900 mdpl.',
    'Pembelajaran sehari penuh pukul 07.00–14.00 WIB, Senin–Jumat, menerapkan Kurikulum Merdeka dengan pendekatan pembelajaran mendalam, pembiasaan ibadah, kitab kuning, dan literasi teknologi.',
    'Tahun Pelajaran 2026/2027: 134 peserta didik dalam empat rombongan belajar (VII, VIII A, VIII B, IX).',
    'Kepala sekolah: Siti Nurmilah, Lc. | NPSN 20270061 | NSS 202020203512 | Status swasta.',
    'Telepon 0857-7005-4232 | Email smpsattaufiq@gmail.com | Koordinat -6.643043, 106.884216.',
  ] },
  'visi-misi': { id: 'visi-misi', title: 'Visi & Misi Sekolah', subtitle: 'Arah pembinaan iman, akhlak, prestasi, teknologi, dan kepedulian lingkungan.', points: [
    'Visi: Terwujudnya peserta didik yang beriman, berakhlakul karimah, berprestasi, berwawasan teknologi, serta peduli terhadap lingkungan.',
    'Misi: Menanamkan iman dan takwa; membentuk akhlak mulia dan keteladanan Rasulullah; menanamkan integritas, tanggung jawab, dan disiplin.',
    'Mengembangkan potensi akademik melalui teknologi; meningkatkan keterampilan abad 21 lewat pembelajaran aktif, kreatif, produktif; membangun kepedulian lingkungan.',
    'Target 2028: seluruh peserta didik mengikuti kegiatan keagamaan dan menerapkan budaya salam, sapa, senyum, sopan, santun; 75% peserta didik beragama Islam hafal Juz 30.',
    'Target lain: tim Pramuka, Rohis, dan Futsal juara tingkat kecamatan; 50% pembelajaran memakai media audiovisual; jelajah lingkungan setiap semester.',
  ] },
  sejarah: { id: 'sejarah', title: 'Sejarah Singkat', subtitle: 'Perjalanan SMP Islam Attaufiq.', points: [], paragraph: 'SMPS Islam Attaufiq memperoleh predikat akreditasi B (Baik) dari Badan Akreditasi Nasional Sekolah/Madrasah (BAN-S/M) pada tahun 2021. Sejak tahun 2022, kegiatan pembelajaran diselenggarakan di Kampung Cikatapis, Desa Pasir Angin, Kecamatan Megamendung, di bawah naungan Yayasan Ittihaf Sadatil Muttaqin Al Azizi. Berada di kawasan pegunungan yang sejuk dan asri, sekolah menghadirkan lingkungan belajar yang nyaman dan kondusif bagi peserta didik. Sebagai bagian dari upaya menjaga dan meningkatkan mutu pendidikan, pada tanggal 23–24 September 2026, SMPS Islam Attaufiq kembali melaksanakan visitasi akreditasi oleh Badan Akreditasi Nasional Pendidikan Anak Usia Dini, Pendidikan Dasar, dan Pendidikan Menengah (BAN-PDM) dengan hasil akreditasi B (Baik). Hingga Tahun Pelajaran 2026/2027, sekolah melayani 134 peserta didik yang terbagi dalam empat rombongan belajar.' },
  struktur: { id: 'struktur', title: 'Struktur Organisasi', subtitle: 'Susunan pengelola sekolah sesuai naskah.', points: [
    'Ketua Yayasan: Ustd. Badrudin | Ketua Komite: Ustd. Yusuf Badrudin | Kepala Sekolah: Siti Nurmilah, Lc.',
    'Wakil Kurikulum & Akademik: Iwan Kurniawan, A.Ma. | Wakil Kesiswaan & Bina Prestasi: Siti Arrisalatus Sa’diah, S.S.I. | Wakil Sarana & Prasarana: Rully Haryanto, S.Pd.',
    'Bendahara 1: Intan Rahayu Sevtiani, S.Pd. | Bendahara 2: Raden Anisa Zahra, S.Pd. | Operator BOSP: Muhamad Teguh Alamsah, S.Pd.',
    'Tata Usaha dan Pembina OSIS: Siti Arrisalatus Sa’diah, S.S.I. | Wali kelas VII/VIII/IX: Siti Nurhalisa, S.Pd. / Siti Arrisalatus Sa’diah, S.S.I. / Intan Rahayu Sevtiani, S.Pd.',
    'Guru piket: Raden Anisa Zahra, S.Pd. | Pembina Pramuka: Rully Haryanto, S.Pd. dan Intan Rahayu Sevtiani, S.Pd.',
    'Pelatih: Pramuka—Alif Ramdhan, Siti Holinda; Karate—M. Juaeni; Panahan—Muhamad Teguh Alamsah, S.Pd.; Hadrah—Siti Arrisalatus Sa’diah, S.S.I.; Futsal—Genta Buana.',
  ] },
  guru: { id: 'guru', title: 'Guru & Tenaga Kependidikan', subtitle: 'Nama dan bidang tugas sesuai naskah sekolah.', points: [
    'Siti Nurmilah, Lc. : Kitab Kuning (Nuruzhalam)',
    'Iwan Kurniawan, A.Ma. : Matematika (MTK), IPA',
    'Siti Arrisalatus Sa’diah, S.S.I. : PAI',
    'Muhamad Teguh Alamsah, S.Pd. : Pembiasaan, BTQ',
    'Rully Haryanto, S.Pd. : IPS, Informatika, Lab. Komputer',
    'Yusuf Nabhan, S.Pd. : Bahasa Indonesia',
    'Siti Sartika Zahra, S.Pd. : Fiqih',
    'Intan Rahayu Sevtiani, S.Pd. : Bahasa Inggris',
    'Raden Anisa Zahra, S.Pd. : Seni Budaya',
    'Siti Nurhalisa, S.Pd. : PKN',
    'M. Juwaeni : Bahasa Sunda',
    'M. Reza Fathir, S.Pd. : PJOK',
    'Ustadz Yusuf Badruddin : Halaqah Tahsin Qur’an',
    'Irfan Ajizi, M.Pd. : Sejarah Kebudayaan Islam (SKI)',
  ] },
  sarana: { id: 'sarana', title: 'Sarana & Prasarana', subtitle: 'Fasilitas yang disebutkan dalam naskah sekolah.', points: [
    'Lahan 2.587 m² milik yayasan, lingkungan asri dengan pemandangan pegunungan; lokasi di pinggir jalur utama alternatif menuju Puncak.',
    'Listrik PLN 6.600 watt dan internet Telkom Indihome; ruang belajar untuk empat rombongan belajar serta ruang rapat.',
    'Data fasilitas yang dicantumkan: 5 ruang kelas, mushala, 1 lapangan olahraga, 1 perpustakaan/sudut baca, 3 toilet, area parkir, kantor kepala sekolah, kantor guru, dapur umum.',
  ] },
  kurikulum: { id: 'kurikulum', title: 'Kurikulum', subtitle: 'Kurikulum Merdeka dengan pembelajaran mendalam dan penguatan karakter.', points: [
    'Kurikulum Merdeka untuk kelas VII–IX; pembelajaran mendalam berprinsip berkesadaran, bermakna, dan menggembirakan.',
    'Koding dan kecerdasan artifisial diintegrasikan dalam Informatika; pendidikan perubahan iklim diintegrasikan dalam IPA dan IPS.',
    'Program harian: Dhuha dan Dzuhur berjamaah serta tadarus. Program keislaman: kitab kuning, Maulid Diba’i/Tahlil, Pesantren Kilat, peringatan hari besar Islam.',
    'Kokurikuler: kolaborasi lintas disiplin, Gerakan Tujuh Kebiasaan Anak Indonesia Hebat, MPLS, dan LDKS.',
    'Asesmen diagnostik, formatif, dan sumatif (ASTS, ASAS, ASAT), remedial dan pengayaan berdasarkan KKTP. Delapan dimensi lulusan: iman dan takwa, kewargaan, nalar kritis, kreativitas, kolaborasi, kemandirian, kesehatan, komunikasi.',
  ] },
  akreditasi: { id: 'akreditasi', title: 'Akreditasi & Identitas', subtitle: 'Status dan dokumen legalitas yang tertera pada naskah.', points: [
    'Akreditasi B (Baik), nilai 81; BAN-S/M; SK No. 1347/BAN-SM/SK/2021; sertifikat PD.32.21.11284.',
    'Ditetapkan 8 Desember 2021 di Jakarta dan berlaku sampai 31 Desember 2026. Visitasi ulang BAN-PDM pada 23–24 September 2026 memperoleh hasil Akreditasi B (Baik).',
    'NPSN 20270061 | NSS 202020203512 | Status sekolah swasta.',
  ] },
  galeri: { id: 'galeri', title: 'Galeri Sekolah', subtitle: 'Album dikelompokkan menurut kategori kegiatan pada naskah sekolah.', points: [
    'Lingkungan sekolah: gedung, sarana, lingkungan Megamendung, serta gerbang dan halaman sekolah.',
    'Ekstrakurikuler: Pramuka dengan latihan rutin, serta dokumentasi Karate, Futsal, Memanah, dan Hadrah.',
    'Pembiasaan harian: salat Dhuha dan Dzuhur berjemaah, tadarus Al-Qur’an, dan kajian keislaman; keterangan sesuai naskah: “Pembiasaan religius peserta didik setiap hari.”',
    'Kegiatan sekolah: pertemuan wali murid, rapat guru, visitasi akreditasi, outing class, MPLS, upacara, kegiatan belajar mengajar, Isra Mi’raj, dan Pesantren Kilat.',
  ] },
  dokumen: { id: 'dokumen', title: 'Dokumen & Persyaratan PPDB', subtitle: 'Berkas penerimaan peserta didik baru.', points: [
    'Lulusan SD/sederajat; formulir pendaftaran; fotokopi Kartu Keluarga dan Akte Kelahiran.',
    'Pas foto 3×4 terbaru berlatar merah/biru sebanyak 3 lembar; biaya pendaftaran Rp 50.000.',
    'Kontak panitia: 0857-7005-4232 atau 0812-9330-2700.',
  ] },
};

export function initProfilPage(): void {
  const sidebarItems = document.querySelectorAll<HTMLButtonElement>('[data-profil-tab]');
  const detailTitle = document.getElementById('profilDetailTitle');
  const detailSubtitle = document.getElementById('profilDetailSubtitle');
  const detailList = document.getElementById('profilDetailList');
  const detailParagraph = document.getElementById('profilDetailParagraph');
  const organizationChart = document.getElementById('struktur-bagan');
  if (!sidebarItems.length || !detailTitle || !detailSubtitle || !detailList) return;
  const selectTab = (tabId: ProfilTabId): void => {
    const detail = PROFIL_TAB_DETAILS[tabId]; if (!detail) return;
    sidebarItems.forEach((btn) => btn.classList.toggle('active', btn.dataset.profilTab === tabId));
    detailTitle.textContent = detail.title; detailSubtitle.textContent = detail.subtitle;
    if (detailParagraph) {
      detailParagraph.textContent = detail.paragraph ?? '';
      detailParagraph.hidden = !detail.paragraph;
    }
    detailList.hidden = Boolean(detail.paragraph);
    detailList.classList.toggle('teacher-list', tabId === 'guru');
    detailList.innerHTML = detail.points.map((point) => `<li><span class="check-dot">✓</span><span>${point}</span></li>`).join('');
    if (organizationChart) organizationChart.hidden = tabId !== 'struktur';
  };
  sidebarItems.forEach((btn) => btn.addEventListener('click', () => {
    const tabId = btn.dataset.profilTab as ProfilTabId | undefined; if (!tabId) return;
    selectTab(tabId);
    const targetId: Partial<Record<ProfilTabId, string>> = {
      profil: 'identitas',
      'visi-misi': 'visi-misi',
      struktur: 'struktur-bagan',
      galeri: 'galeri-sekolah',
    };
    (targetId[tabId] ? document.getElementById(targetId[tabId]!) : document.getElementById('profilDetailCard'))
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.getElementById('openVideoProfilBtn')?.addEventListener('click', () => { const modal = document.getElementById('videoModal'); if (modal) modal.hidden = false; });
  document.querySelectorAll<HTMLElement>('[data-close-video]').forEach((el) => el.addEventListener('click', () => { const modal = document.getElementById('videoModal'); if (modal) modal.hidden = true; }));
  document.getElementById('videoModal')?.addEventListener('click', (e: MouseEvent) => { if (e.target === e.currentTarget) (e.currentTarget as HTMLElement).hidden = true; });
}

export type { SearchableItem };
