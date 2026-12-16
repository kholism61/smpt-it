export type PpdbTabId =
  | 'beranda-ppdb'
  | 'alur'
  | 'syarat'
  | 'jadwal'
  | 'formulir'
  | 'status'
  | 'pembayaran'
  | 'pengumuman'
  | 'daftar-ulang'
  | 'faq';

export interface PpdbTabInfo {
  readonly id: PpdbTabId;
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly string[];
}

const PPDB_TAB_INFO: Record<PpdbTabId, PpdbTabInfo> = {
  'beranda-ppdb': {
    id: 'beranda-ppdb',
    title: 'Informasi PPDB 2027–2028',
    subtitle: 'Ringkasan pendaftaran peserta didik baru SMP Islam Attaufiq.',
    items: [
      'Gelombang 1 (Des 2026 – Maret 2027): Gratis 100% Biaya Lab Komputer.',
      'Gelombang 2 (April – Juni 2027): Gratis 50% Biaya Lab Komputer.',
      'Informasi pendaftaran dapat diperoleh dengan menghubungi panitia atau datang langsung ke sekretariat sekolah.',
    ],
  },
  alur: {
    id: 'alur',
    title: 'Alur Pendaftaran PPDB (7 Langkah)',
    subtitle: 'Ikuti tahapan berikut agar proses pendaftaran berjalan lancar.',
    items: [
      '1. Buat akun pendaftaran dengan nomor WhatsApp aktif — 2. Isi formulir calon peserta didik.',
      '3. Unggah fotokopi KK, Akte Kelahiran, pas foto 3×4 — 4. Bayar Rp 50.000 dan kirim bukti pembayaran.',
      '6. Pengumuman hasil seleksi (Juni 2027) — 7. Daftar Ulang di sekolah.',
    ],
  },
  syarat: {
    id: 'syarat',
    title: 'Syarat & Ketentuan Pendaftaran',
    subtitle: 'Dokumen wajib yang perlu disiapkan oleh calon peserta didik baru.',
    items: [
      'Lulusan SD/Sederajat yang dibuktikan dengan Ijazah/SKL.',
      'Fotokopi Kartu Keluarga (KK) dan Akte Kelahiran.',
      'Pas foto 3×4 terbaru berlatar merah/biru sebanyak 3 foto serta biaya pendaftaran Rp 50.000.',
    ],
  },
  jadwal: {
    id: 'jadwal',
    title: 'Jadwal Lengkap PPDB 2027–2028',
    subtitle: 'Catat tanggal penting setiap gelombang pendaftaran.',
    items: [
      'Gelombang 1: Desember 2026–Maret 2027 (gratis 100% biaya Lab Komputer).',
      'Gelombang 2: April–Juni 2027 (gratis 50% biaya Lab Komputer).',
      'Pengumuman hasil: Juni 2027. Daftar ulang: 15 Juni–7 Juli 2027. MPLS: Juli 2027.',
    ],
  },
  formulir: {
    id: 'formulir',
    title: 'Formulir Pendaftaran Online',
    subtitle: 'Isi data calon peserta didik; panitia menghubungi orang tua/wali melalui WhatsApp.',
    items: [
      'Formulir memuat NISN, tempat dan tanggal lahir, jenis kelamin, nama orang tua/wali, asal SD/MI, WhatsApp, dan alamat.',
      'Berkas yang diminta: KK, Akte Kelahiran, dan pas foto 3×4. Setelah dikirim, panitia menghubungi melalui WhatsApp.',
    ],
  },
  status: {
    id: 'status',
    title: 'Cek Status Pendaftaran',
    subtitle: 'Konfirmasi status berkas dan verifikasi pendaftaran calon siswa.',
    items: [
      'Status: Terdaftar (menunggu verifikasi), Menunggu pembayaran, Terverifikasi, Diterima, atau Daftar ulang selesai.',
      'Jika status belum berubah dalam 1×24 jam, hubungi panitia.',
      'Hubungi Ibu Siti Nurmilah, Lc (0857-7005-4232) atau Bpk M. Teguh A, S.Pd. (0812-9330-2700) dengan menyebutkan nama calon siswa.',
    ],
  },
  pembayaran: {
    id: 'pembayaran',
    title: 'Informasi Pembayaran Pendaftaran',
    subtitle: 'Biaya pendaftaran awal sebesar Rp 50.000.',
    items: [
      'Biaya pendaftaran: Rp 50.000 (mendapatkan formulir dan verifikasi berkas).',
      'Promo Gelombang 1: 100% Gratis Biaya Lab Komputer | Gelombang 2: 50% Gratis Biaya Lab Komputer.',
      'Pembayaran tunai di kantor sekolah atau transfer BCA 7370703340. Kirim bukti ke WhatsApp 0857-7005-4232.',
    ],
  },
  pengumuman: {
    id: 'pengumuman',
    title: 'Pengumuman Hasil Seleksi',
    subtitle: 'Informasi kelulusan peserta didik baru Tahun Pelajaran 2027–2028.',
    items: [
      'Pengumuman hasil seleksi dijadwalkan pada bulan Juni 2027.',
      'Informasi resmi disampaikan melalui WhatsApp orang tua dan papan pengumuman sekolah.',
    ],
  },
  'daftar-ulang': {
    id: 'daftar-ulang',
    title: 'Prosedur Daftar Ulang',
    subtitle: 'Tahap akhir bagi calon siswa yang dinyatakan diterima.',
    items: [
      'Daftar ulang berlangsung 15 Juni–7 Juli 2027 di sekretariat sekolah, Kp. Cikatapis RT 004/005, Desa Pasir Angin, Megamendung.',
      'Bawa berkas asli KK, Akte Kelahiran, ijazah/SKL SD, pas foto, serta biaya yang harus dilunasi.',
    ],
  },
  faq: {
    id: 'faq',
    title: 'FAQ (Tanya Jawab PPDB)',
    subtitle: 'Pertanyaan yang sering diajukan oleh orang tua/wali murid.',
    items: [
      'Apakah ada promo di Gelombang 1? Ya, 100% Gratis Biaya Lab Komputer untuk pendaftar Des 2026 – Maret 2027.',
      'Bagaimana jika ingin survei sekolah langsung? Silakan kunjungi Kp. Cikatapis RT 004/005, Pasir Angin, Megamendung pada jam kerja.',
    ],
  },
};

export function initPpdbPage(): void {
  const sidebarButtons = document.querySelectorAll<HTMLButtonElement>('[data-ppdb-tab]');
  const detailTitle = document.getElementById('ppdbDetailTitle');
  const detailSubtitle = document.getElementById('ppdbDetailSubtitle');
  const detailList = document.getElementById('ppdbDetailList');

  if (!sidebarButtons.length || !detailTitle || !detailSubtitle || !detailList) {
    return;
  }

  const selectTab = (tabId: PpdbTabId): void => {
    const info = PPDB_TAB_INFO[tabId];
    if (!info) return;

    sidebarButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ppdbTab === tabId);
    });

    detailTitle.textContent = info.title;
    detailSubtitle.textContent = info.subtitle;
    detailList.innerHTML = info.items
      .map((item) => `<li><span class="check-dot">✓</span><span>${item}</span></li>`)
      .join('');
  };

  sidebarButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.ppdbTab as PpdbTabId | undefined;
      if (!tabId) return;
      selectTab(tabId);
      const targetId = tabId === 'alur' ? 'alur-ppdb' : tabId === 'syarat' ? 'syarat-ppdb' : tabId === 'jadwal' ? 'jadwal-ppdb' : 'ppdbDetailCard';
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (tabId === 'formulir') {
        const openBtn = document.querySelector<HTMLElement>('[data-open-ppdb]');
        openBtn?.click();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-download-doc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const docName = btn.dataset.downloadDoc ?? 'Dokumen PPDB';
      const detail = document.getElementById('ppdbDetailCard');
      selectTab('syarat');
      detailTitle.textContent = `Pratinjau ${docName}`;
      detail?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}
