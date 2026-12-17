import { initArtikelPage } from './artikel.js';
import { SEARCHABLE_ITEMS } from './data.js';
import { initInformasiPage } from './informasi.js';
import { initKegiatanPage } from './kegiatan.js';
import { initPpdbPage } from './ppdb.js';
import { initPrestasiPage } from './prestasi.js';
import { initProfilPage } from './profil.js';
import { initProgramPage } from './program.js';

/** Initialize navbar dropdowns, mobile menu toggle, and active link state. */
function initNavbar(): void {
  const dropdowns = document.querySelectorAll<HTMLElement>('.nav-dropdown');
  const navLinks = document.getElementById('navLinks');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');

  const closeAllDropdowns = (): void => {
    dropdowns.forEach((dropdown) => {
      dropdown.classList.remove('open');
      const trigger = dropdown.querySelector<HTMLButtonElement>('.nav-dropdown-trigger');
      trigger?.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector<HTMLButtonElement>('.nav-dropdown-trigger');
    trigger?.addEventListener('click', (event: MouseEvent) => {
      event.stopPropagation();
      const wasOpen = dropdown.classList.contains('open');
      closeAllDropdowns();
      if (!wasOpen) {
        dropdown.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  if (window.location.pathname.toLowerCase().includes('artikel')) {
    document.querySelector('.nav-more-trigger')?.classList.add('active');
  }

  document.addEventListener('click', closeAllDropdowns);

  mobileMenuBtn?.addEventListener('click', () => {
    navLinks?.classList.toggle('mobile-open');
  });

  document.querySelectorAll<HTMLAnchorElement>('.nav-links a.nav-item').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-links .nav-item').forEach((item) => {
        item.classList.remove('active');
      });
      link.classList.add('active');
      navLinks?.classList.remove('mobile-open');
    });
  });
}

/** Send every PPDB registration button to the published registration URL. */
function initPpdbModal(): void {
  const openRegistrationLink = (): void => {
    window.open('https://bit.ly/PPDBAttaufiq27', '_blank', 'noopener,noreferrer');
  };

  document.querySelectorAll<HTMLElement>('[data-open-ppdb]').forEach((trigger) => {
    trigger.addEventListener('click', openRegistrationLink);
  });

  document.getElementById('qrBox')?.addEventListener('click', openRegistrationLink);
}

/** Initialize the quick search modal for jumping to dashboard sections. */
function initSearchModal(): void {
  const searchModal = document.getElementById('searchModal');
  const openSearchBtn = document.getElementById('openSearchBtn');
  const searchInput = document.getElementById('searchInput') as HTMLInputElement | null;
  const searchResults = document.getElementById('searchResults');

  if (!searchModal || !openSearchBtn || !searchInput || !searchResults) {
    return;
  }

  const renderResults = (query = ''): void => {
    const normalized = query.trim().toLowerCase();
    const filtered = SEARCHABLE_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.tag.toLowerCase().includes(normalized)
    );

    searchResults.innerHTML = filtered
      .map(
        (item) => `
        <a href="${item.target}" class="search-result-item" data-search-jump>
          <span>${item.label}</span>
          <span class="modal-badge">${item.tag}</span>
        </a>
      `
      )
      .join('');

    searchResults.querySelectorAll<HTMLAnchorElement>('[data-search-jump]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        searchModal.hidden = true;
      });
    });
  };

  openSearchBtn.addEventListener('click', () => {
    searchModal.hidden = false;
    renderResults('');
    window.setTimeout(() => searchInput.focus(), 60);
  });

  searchInput.addEventListener('input', () => {
    renderResults(searchInput.value);
  });
}

/** Initialize shared modal close buttons and backdrop click dismissal. */
function initModalDismissal(): void {
  const modals = [
    document.getElementById('ppdbModal'),
    document.getElementById('searchModal'),
  ].filter((el): el is HTMLElement => el !== null);

  document.querySelectorAll<HTMLElement>('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      modals.forEach((modal) => {
        modal.hidden = true;
      });
    });
  });

  modals.forEach((modal) => {
    modal.addEventListener('click', (event: MouseEvent) => {
      if (event.target === modal) {
        modal.hidden = true;
      }
    });
  });
}

/** Initialize Ekstrakurikuler carousel prev/next controls. */
function initEkskulCarousel(): void {
  const track = document.getElementById('ekskulTrack');
  if (!track) return;

  document.getElementById('ekskulNext')?.addEventListener('click', () => {
    if (track.firstElementChild) {
      track.appendChild(track.firstElementChild);
    }
  });

  document.getElementById('ekskulPrev')?.addEventListener('click', () => {
    if (track.lastElementChild) {
      track.prepend(track.lastElementChild);
    }
  });
}

/** Replace generic icon placeholders with clear monochrome outline symbols. */
function initMonochromeIcons(): void {
  const icons: Array<[RegExp, string]> = [
    [/sains|riset|mikroskop/i, '<path d="m9 3 6 0m-4 0v7l-5.5 8.2A1.8 1.8 0 0 0 7 21h10a1.8 1.8 0 0 0 1.5-2.8L13 10V3m-5 12h8m-6-3h4"/>'],
    [/shalat dhuha/i, '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'],
    [/tadarus|al-qur|literasi|riset|kitab|buku/i, '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22zM4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8m-8 4h8"/>'],
    [/maulid|keislaman|islam|masjid/i, '<path d="M4 20h16M6 20v-8l6-4 6 4v8M9 20v-5h6v5M12 3a4 4 0 1 0 4 5 5 5 0 0 1-4-5z"/>'],
    [/organisasi|osis|siswa|guru|tenaga|anggota|beasiswa/i, '<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/>'],
    [/outing|berenang|kunjungan/i, '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M7 6V4h10v2M7 19v2m10-2v2M7 11h10m-8 0v3m6-3v3"/>'],
    [/teknologi|komputer|digital/i, '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M7 8h10m-10 3h6"/>'],
    [/bahasa|english|arab/i, '<path d="m4 5 7 0M7.5 3v2c0 5-2 8-5 10m2-6c1 2 3 4 5 5M13 20l4-11 4 11m-6-4h5"/>'],
    [/festival|kompetisi|lomba|prestasi|akreditasi|penghargaan|juara/i, '<path d="M8 21h8m-4-4v4M7 3h10v5a5 5 0 0 1-10 0zM7 5H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>'],
    [/pengumuman|berita/i, '<path d="M3 11V7l15-4v16L3 15v-4m0 0h5l3 9H7l-2-8m15-7a4 4 0 0 1 0 8"/>'],
    [/akademik/i, '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3z"/>'],
    [/karakter/i, '<path d="m12 22 1.8-1C18.3 18.5 20 15 20 9V5l-8-3-8 3v4c0 6 1.7 9.5 6.2 12z"/><path d="m9 12 2 2 4-4"/>'],
    [/kemitraan|kolaborasi/i, '<path d="m8 12 2-2a3 3 0 0 1 4 0l1 1m-9 2-3-3 4-4 3 2m5 4 3-3 4 4-4 4-3-2m-9-2 4 4a2 2 0 0 0 3 0l2-2"/>'],
    [/kalender|agenda|jadwal|waktu|sejarah/i, '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 4h3m3 0h3m-9 3h3"/>'],
    [/surat|dokumen|laporan|berkas|formulir|pendaftaran|ppdb/i, '<path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v6h6M9 13h6m-6 4h6"/>'],
    [/galeri|foto|gambar|dokumentasi/i, '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>'],
    [/kontak|telepon|hubungi/i, '<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-7-7l3-2z"/>'],
    [/visi|misi|target|tujuan/i, '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'],
    [/profil|sekolah|identitas|fasilitas|sarana|gedung/i, '<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01"/>'],
    [/program|kurikulum|kelas|pendidikan/i, '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22zM4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>'],
    [/lingkungan|alam|hijau|tanaman/i, '<path d="M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 9-8 9-16zM4 21c3-5 7-8 12-11"/>'],
    [/kegiatan|aktivitas|ekskul|olahraga|karate|futsal|panah|pramuka|hadrah/i, '<path d="M4 18V9m5 9V5m5 13v-7m5 7V3"/>'],
  ];
  document.querySelectorAll<SVGElement>('.icon-line').forEach((icon) => {
    const context = icon.closest<HTMLElement>('button, a, .card-header, .sidebar-head-icon, .pstat-card, .ekskul-pill, .pillar-icon, .tile-icon, .quick-icon, .program-tile, .social-list li, li')?.textContent || icon.parentElement?.parentElement?.textContent || '';
    const match = icons.find(([pattern]) => pattern.test(context));
    if (/beranda|home/i.test(context)) icon.innerHTML = '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>';
    else icon.innerHTML = match?.[1] ?? '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>';
  });

  const achievementIcons: Array<[RegExp, string]> = [
    [/pramuka|garuda/i, '<path d="m12 3 2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7zM8 18l-1 3 5-2 5 2-1-3"/>'],
    [/lt\.?\s*ii|terbaik/i, '<path d="M8 21h8m-4-4v4M7 3h10v5a5 5 0 0 1-10 0zM7 5H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>'],
    [/futsal/i, '<circle cx="12" cy="12" r="9"/><path d="m8 7 4-2 4 2 1 5-3 4H9l-3-4zM8 7l1 5m7-5-1 5m-6 4-3-4m12 0-3 4m-6-4h6"/>'],
    [/karate|sabuk/i, '<path d="M4 8h16l-2 4 2 4H4l2-4zM6 12h12m-6-4v8"/>'],
  ];
  document.querySelectorAll<HTMLElement>('.star-badge').forEach((badge) => {
    const context = badge.parentElement?.textContent ?? '';
    const match = achievementIcons.find(([pattern]) => pattern.test(context));
    badge.innerHTML = `<svg class="icon-line" viewBox="0 0 24 24" aria-hidden="true">${match?.[1] ?? '<path d="m12 3 2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z"/>'}</svg>`;
  });
}

/** Inject a consistent mobile bottom navigation bar across all rooms. */
function initMobileBottomNav(): void {
  const path = window.location.pathname.toLowerCase();
  const items = path.includes('artikel') ? [
    {
      href: 'index.html', label: 'Beranda',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      match: (p: string) => p.endsWith('/') || p.endsWith('index.html'),
    },
    {
      href: 'artikel.html', label: 'Artikel',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18l-7-4-7 4z"/><path d="M9 8h6m-6 4h6"/></svg>',
      match: (p: string) => p.includes('artikel'),
    },
    {
      href: 'kegiatan.html', label: 'Kegiatan',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      match: (p: string) => p.includes('kegiatan'),
    },
    {
      href: 'prestasi.html', label: 'Prestasi',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      match: (p: string) => p.includes('prestasi'),
    },
    {
      href: 'informasi.html', label: 'Lainnya',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
      match: (p: string) => p.includes('informasi'),
    },
  ] : [
    {
      href: 'index.html',
      label: 'Beranda',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      match: (p: string) => p.endsWith('/') || p.endsWith('index.html'),
    },
    {
      href: 'profil.html',
      label: 'Profil',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      match: (p: string) => p.includes('profil'),
    },
    {
      href: 'ppdb.html',
      label: 'PPDB',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
      match: (p: string) => p.includes('ppdb'),
    },
    {
      href: 'program.html',
      label: 'Program',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      match: (p: string) => p.includes('program'),
    },
    {
      href: 'kegiatan.html',
      label: 'Kegiatan',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      match: (p: string) => p.includes('kegiatan'),
    },
    {
      href: 'prestasi.html',
      label: 'Prestasi',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      match: (p: string) => p.includes('prestasi'),
    },
    {
      href: 'artikel.html',
      label: 'Artikel',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18l-7-4-7 4z"/><path d="M9 8h6m-6 4h6"/></svg>',
      match: (p: string) => p.includes('artikel'),
    },
    {
      href: 'informasi.html',
      label: 'Informasi',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
      match: (p: string) => p.includes('informasi'),
    },
  ];

  const nav = document.createElement('nav');
  nav.className = `mobile-bottom-nav${path.includes('artikel') ? ' mobile-article-nav' : ''}`;
  nav.setAttribute('aria-label', 'Navigasi Bawah Mobile');
  nav.innerHTML = items
    .map(
      (item) =>
        `<a href="${item.href}" class="mbn-item${item.match(path) ? ' active' : ''}"><span>${item.icon}</span><small>${item.label}</small></a>`
    )
    .join('');
  if (path.includes('artikel')) {
    const articleLanguage = new URLSearchParams(window.location.search).get('bahasa');
    const bottomLabels: Record<string, string[]> = {
      en: ['Home', 'Articles', 'Activities', 'Awards', 'More'],
      ar: ['الرئيسية', 'مقالات', 'أنشطة', 'إنجازات', 'المزيد'],
    };
    bottomLabels[articleLanguage ?? '']?.forEach((label, index) => {
      const itemLabel = nav.querySelectorAll<HTMLElement>('.mbn-item small')[index];
      if (itemLabel) itemLabel.textContent = label;
    });
  }

  document.body.appendChild(nav);
}

document.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      void navigator.serviceWorker.register('/sw.js');
    });
  }
  initNavbar();
  initPpdbModal();
  initSearchModal();
  initModalDismissal();
  initEkskulCarousel();
  initMonochromeIcons();
  initProfilPage();
  initPpdbPage();
  initProgramPage();
  initKegiatanPage();
  initPrestasiPage();
  initInformasiPage();
  initArtikelPage();
  initMobileBottomNav();
});
