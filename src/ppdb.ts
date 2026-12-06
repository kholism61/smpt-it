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
    title: 'Informasi PPDB Online 2027–2028',
    subtitle: 'Ringkasan pendaftaran peserta didik baru SMP Islam Attaufiq.',
    items: [
      'Gelombang 1 (Des 2026 – Maret 2027): Gratis 100% Biaya Lab Komputer.',
      'Gelombang 2 (April – Juni 2027): Gratis 50% Biaya Lab Komputer.',
      'Pendaftaran dapat dilakukan secara online maupun datang langsung ke sekretariat sekolah.',
    ],
  },
  alur: {
    id: 'alur',
    title: 'Alur Pendaftaran PPDB (7 Langkah)',
    subtitle: 'Ikuti tahapan berikut agar proses pendaftaran berjalan lancar.',
    items: [
      '1. Buat Akun / Hubungi Panitia — 2. Isi Formulir Online — 3. Upload Berkas (KK, Akte, Pas Foto).',
      '4. Pembayaran biaya pendaftaran Rp 50.000 — 5. Verifikasi berkas oleh panitia.',
      '6. Pengumuman hasil seleksi (Juni 2027) — 7. Daftar Ulang di sekolah.',
    ],
  },
  syarat: {
    id: 'syarat',
    title: 'Syarat & Ketentuan Pendaftaran',
    subtitle: 'Dokumen wajib yang perlu disiapkan oleh calon peserta didik baru.',
    items: [
      'Lulusan SD/Sederajat yang dibuktikan dengan Ijazah/SKL.',
      'Fotocopy Kartu Keluarga (KK) dan Akte Kelahiran masing-masing 2 lembar.',
      'Pas Foto 3×4 terbaru (latar merah/biru) serta biaya pendaftaran Rp 50.000.',
    ],
  },
  jadwal: {
    id: 'jadwal',
    title: 'Jadwal Lengkap PPDB 2027–2028',
    subtitle: 'Catat tanggal penting setiap gelombang pendaftaran.',
    items: [
      'Gelombang 1: Desember 2026 – Maret 2027 (Status: Aktif).',
      'Gelombang 2: April – Juni 2027 (Status: Segera).',
      'Pengumuman Hasil & Daftar Ulang: Juni 2027.',
    ],
  },
  formulir: {
    id: 'formulir',
    title: 'Formulir Pendaftaran Online',
    subtitle: 'Isi data calon siswa melalui modal pendaftaran atau tautan bit.ly/PPDBAttaufiq27.',
    items: [
      'Klik tombol "Daftar Sekarang" untuk membuka formulir pendaftaran instan.',
      'Setelah mengisi data, konfirmasi langsung ke WhatsApp Panitia (0857-7005-4232).',
    ],
  },
  status: {
    id: 'status',
    title: 'Cek Status Pendaftaran',
    subtitle: 'Konfirmasi status berkas dan verifikasi pendaftaran calon siswa.',
    items: [
      'Status pendaftaran diverifikasi maksimal 1×24 jam setelah berkas dan bukti pembayaran dikirim.',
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
      'Membawa berkas fisik asli/fotocopy (KK, Akte Kelahiran, SKL/Ijazah SD, Pas Foto 3×4).',
      'Melakukan pengukuran seragam sekolah dan orientasi jadwal masuk siswa baru.',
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
