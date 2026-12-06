import { SCHOOL_WHATSAPP_NUMBER, SEARCHABLE_ITEMS } from './data.js';
import { initInformasiPage } from './informasi.js';
import { initKegiatanPage } from './kegiatan.js';
import { initPpdbPage } from './ppdb.js';
import { initPrestasiPage } from './prestasi.js';
import { initProfilPage } from './profil.js';
import { initProgramPage } from './program.js';
import type { PpdbRegistrationData } from './types.js';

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

/** Extract typed PPDB registration values from the submitted form. */
function parseRegistrationForm(form: HTMLFormElement): PpdbRegistrationData {
  const formData = new FormData(form);
  return {
    nama: String(formData.get('nama') ?? '').trim(),
    asalSekolah: String(formData.get('asalSekolah') ?? '').trim(),
    gelombang: String(formData.get('gelombang') ?? '').trim(),
    whatsapp: String(formData.get('whatsapp') ?? '').trim(),
    alamat: String(formData.get('alamat') ?? '').trim(),
  };
}

/** Initialize the PPDB Online registration modal and WhatsApp handoff. */
function initPpdbModal(): void {
  const ppdbModal = document.getElementById('ppdbModal');
  const ppdbForm = document.getElementById('ppdbForm') as HTMLFormElement | null;
  const ppdbSuccess = document.getElementById('ppdbSuccess');
  const ppdbSuccessSummary = document.getElementById('ppdbSuccessSummary');
  const waConfirmLink = document.getElementById('waConfirmLink') as HTMLAnchorElement | null;

  if (!ppdbModal || !ppdbForm || !ppdbSuccess || !ppdbSuccessSummary || !waConfirmLink) {
    return;
  }

  const openModal = (): void => {
    ppdbForm.hidden = false;
    ppdbSuccess.hidden = true;
    ppdbModal.hidden = false;
  };

  document.querySelectorAll<HTMLElement>('[data-open-ppdb]').forEach((trigger) => {
    trigger.addEventListener('click', openModal);
  });

  document.getElementById('qrBox')?.addEventListener('click', openModal);

  ppdbForm.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault();
    const data = parseRegistrationForm(ppdbForm);

    ppdbSuccessSummary.textContent = `Terima kasih, ${data.nama} (${data.asalSekolah}) telah terdaftar pada ${data.gelombang}. Nomor WA: ${data.whatsapp}.`;
    const waText = encodeURIComponent(
      `Assalamu'alaikum Panitia PPDB SMP Islam Attaufiq, saya ingin mengonfirmasi pendaftaran:\nNama: ${data.nama}\nAsal Sekolah: ${data.asalSekolah}\nGelombang: ${data.gelombang}\nNo. WA: ${data.whatsapp}`
    );
    waConfirmLink.href = `https://wa.me/${SCHOOL_WHATSAPP_NUMBER}?text=${waText}`;

    ppdbForm.hidden = true;
    ppdbSuccess.hidden = false;
    ppdbForm.reset();
  });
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

/** Inject a consistent mobile bottom navigation bar across all rooms. */
function initMobileBottomNav(): void {
  const path = window.location.pathname.toLowerCase();
  const items = [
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
      href: 'informasi.html',
      label: 'Informasi',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
      match: (p: string) => p.includes('informasi'),
    },
  ];

  const nav = document.createElement('nav');
  nav.className = 'mobile-bottom-nav';
  nav.setAttribute('aria-label', 'Navigasi Bawah Mobile');
  nav.innerHTML = items
    .map(
      (item) =>
        `<a href="${item.href}" class="mbn-item${item.match(path) ? ' active' : ''}"><span>${item.icon}</span><small>${item.label}</small></a>`
    )
    .join('');

  document.body.appendChild(nav);
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initPpdbModal();
  initSearchModal();
  initModalDismissal();
  initEkskulCarousel();
  initProfilPage();
  initPpdbPage();
  initProgramPage();
  initKegiatanPage();
  initPrestasiPage();
  initInformasiPage();
  initMobileBottomNav();
});
