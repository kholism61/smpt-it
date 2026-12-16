export type ProgramTabId = 'beranda-program' | 'unggulan' | 'akademik' | 'keislaman' | 'karakter' | 'literasi' | 'teknologi' | 'lingkungan' | 'minat-bakat' | 'kemitraan';
export interface ProgramTabInfo { readonly id: ProgramTabId; readonly title: string; readonly subtitle: string; readonly points: readonly string[]; }
const PROGRAM_TAB_INFO: Record<ProgramTabId, ProgramTabInfo> = {
  'beranda-program': { id: 'beranda-program', title: 'Program Sekolah', subtitle: 'Program terintegrasi untuk membentuk peserta didik beriman, berakhlak, berprestasi, melek teknologi, dan peduli lingkungan.', points: [
    'Meningkatkan kualitas akademik melalui pembelajaran mendalam, literasi, dan numerasi.', 'Menanamkan nilai Islam melalui pembiasaan religius; mengembangkan minat dan bakat lewat ekskul serta kompetisi.', 'Membentuk karakter disiplin, mandiri, bertanggung jawab, dan peduli lingkungan serta masyarakat.',
  ] },
  unggulan: { id: 'unggulan', title: 'Program Unggulan', subtitle: 'Kegiatan pembelajaran, keislaman, kepemimpinan, dan keterampilan siswa.', points: [
    'Dhuha berjamaah setiap hari; tadarus setelah salat dan Intensif Al-Qur’an setiap Jumat. Target 2028: 70% siswa membaca Al-Qur’an dengan baik dan benar, 75% hafal Juz 30.',
    'Kitab kuning dan sorogan; Maulid Diba’i/Tahlil setiap Jumat; MPLS, LDKS, OSIS, dan kepemimpinan Pramuka.',
    'Outing class—berenang, camp, cooking class—setiap semester; Informatika dan lab komputer; Bahasa Inggris dan Arab; Festival Education tiap semester.',
    'Tambahan: Green School Project, Pesantren Ekologi, Outdoor Learning Camp, Literasi Mingguan dan Festival Literasi dan Sains Islam.',
  ] },
  akademik: { id: 'akademik', title: 'Program Akademik', subtitle: 'Pembelajaran mendalam dan asesmen sesuai Kurikulum Merdeka.', points: [
    'Pembelajaran mendalam: berpikir kritis, reflektif, dan mengaitkan materi dengan kehidupan nyata; pembelajaran berbasis projek minimal satu projek per semester.',
    'Pembelajaran berdiferensiasi (konten, proses, produk) diawali asesmen diagnostik.', 'Penguatan literasi dan numerasi: membaca 10 menit sebelum pelajaran dan literasi Kamis.',
    'Asesmen formatif dan sumatif (ASTS, ASAS, ASAT), remedial/pengayaan berdasarkan KKTP; kolaborasi lintas disiplin termasuk pendidikan perubahan iklim.',
  ] },
  keislaman: { id: 'keislaman', title: 'Program Keislaman', subtitle: 'Pembiasaan ibadah dan penguatan pemahaman Islam.', points: [
    'Dhuha dan Dzuhur berjamaah, tadarus, kajian kitab kuning, dan sorogan.', 'Maulid Diba’i, Intensif Al-Qur’an dan Jumat Bersih setiap Jumat.', 'Kajian akidah, akhlak, fiqih, Rohis, Pesantren Kilat Ramadan, Hari Santri, Maulid Nabi, dan Isra Mi’raj.',
  ] },
  karakter: { id: 'karakter', title: 'Pembinaan Karakter', subtitle: 'Nilai keimanan, akhlak, integritas, disiplin, dan kepedulian.', points: [
    'Pembiasaan nilai iman dan takwa serta teladan Rasulullah SAW dalam keseharian.', 'Integritas, tanggung jawab, disiplin, kemandirian, dan budaya salam, sapa, senyum, sopan, santun.', 'Gerakan Tujuh Kebiasaan Anak Indonesia Hebat: bangun pagi, beribadah, olahraga, makan sehat, gemar belajar, bermasyarakat, dan tidur cepat.',
  ] },
  literasi: { id: 'literasi', title: 'Literasi & Riset', subtitle: 'Kegiatan baca, numerasi, projek dan pameran karya.', points: [
    'Membaca 10 menit sebelum pelajaran; numerasi kontekstual; Literasi Mingguan bagi guru dan peserta didik.', 'Festival Literasi dan Sains Islam serta Festival Education untuk pameran karya dan projek.', 'Projek per semester dapat berupa kampanye literasi digital, eksperimen sains sederhana, dan artikel opini tentang lingkungan sekitar.',
  ] },
  teknologi: { id: 'teknologi', title: 'Teknologi & Digital', subtitle: 'Informatika, lab komputer, dan penggunaan media digital.', points: [
    'Informatika dan Lab Komputer masing-masing 2 JP per minggu di semua kelas.', 'Koding dan kecerdasan artifisial terintegrasi dalam Informatika.', 'Target 2028: 50% pembelajaran menggunakan media audiovisual. Promo biaya Lab Komputer: gratis 100% Gelombang 1 dan 50% Gelombang 2.',
  ] },
  lingkungan: { id: 'lingkungan', title: 'Peduli Lingkungan', subtitle: 'Pembelajaran iklim dan kegiatan sekolah berbasis lingkungan.', points: [
    'Pendidikan perubahan iklim dalam IPA, IPS, dan PAI dengan nilai manusia sebagai khalifah di bumi.', 'Piket kelas mingguan dan Jumat Bersih; Outdoor Learning Camp dan jelajah lingkungan setiap semester.', 'Green School Project, Pesantren Ekologi, dan kolaborasi lingkungan dengan masyarakat/UMKM tercantum sebagai program tentatif.',
  ] },
  'minat-bakat': { id: 'minat-bakat', title: 'Minat & Bakat', subtitle: 'Ekstrakurikuler yang dibina di sekolah.', points: [
    'Pramuka (wajib): Sabtu 07.30–12.00. Karate: Kamis 14.00–16.00.', 'Futsal: Sabtu 08.00–11.00. Memanah: Sabtu 09.00–11.00. Hadrah: Jumat.', 'Pembina/pelatih: Rully Haryanto, M. Juwaeni, Genta Buana, Muhamad Teguh Alamsah, S.Pd., dan Siti Arrisalatus Sa’diah, S.S.I.',
  ] },
  kemitraan: { id: 'kemitraan', title: 'Kemitraan & Kunjungan', subtitle: 'Dukungan pembinaan dan kegiatan edukatif.', points: [
    'Dinas Pendidikan Kabupaten Bogor dan Pengawas Pembina mendukung pembinaan, validasi kurikulum, serta pelatihan.', 'Komite dan orang tua berkomunikasi melalui pertemuan berkala, grup WhatsApp, dan pelibatan dalam kegiatan anak.', 'Kunjungan dan outing class meliputi berenang, camp, dan cooking class; mitra lain yang disebut ialah Puskesmas Megamendung, MUI, Damkar, dan Bhabinkamtibmas.',
  ] },
};
export function initProgramPage(): void {
  const triggers = document.querySelectorAll<HTMLElement>('[data-program-tab]'); const title = document.getElementById('programDetailTitle'); const subtitle = document.getElementById('programDetailSubtitle'); const list = document.getElementById('programDetailList');
  if (!triggers.length || !title || !subtitle || !list) return;
  const select = (id: ProgramTabId): void => { const info = PROGRAM_TAB_INFO[id]; if (!info) return; triggers.forEach((el) => el.classList.toggle('active', el.dataset.programTab === id)); title.textContent = info.title; subtitle.textContent = info.subtitle; list.innerHTML = info.points.map((p) => `<li><span class="check-dot">✓</span><span>${p}</span></li>`).join(''); };
  triggers.forEach((el) => el.addEventListener('click', () => { const id = el.dataset.programTab as ProgramTabId | undefined; if (!id) return; select(id); const target = id === 'unggulan' ? document.getElementById('program-unggulan-list') : document.getElementById('programDetailCard'); target?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
}
