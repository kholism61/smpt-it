interface ArticleTranslation { title: string; excerpt: string; content: string; }
interface Article { slug: string; category: string; published: string; image: string; author: string; featured: boolean; translations: Partial<Record<Language, ArticleTranslation>>; }
const articleSources = import.meta.glob<string>('../content/articles/*.md', { eager: true, query: '?raw', import: 'default' });
const articleImages = import.meta.glob<string>('../assets/galeri/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const languages = ['id', 'ar', 'en'] as const;
type Language = typeof languages[number];
interface ArticleFile { slug: string; language: Language; category: string; published: string; image: string; author: string; featured: boolean; translation: ArticleTranslation; }

const ui: Record<Language, Record<string, string>> = {
  id: { hero: 'Kabar Sekolah<br>SMP Islam Attaufiq', intro: 'Informasi terbaru, kegiatan, prestasi, dan artikel edukasi dalam satu ruang baca.', pageTitle: 'Artikel & Berita — SMP Islam Attaufiq', eyebrow: 'JURNAL SEKOLAH · SMP ISLAM ATTAUFIQ', readIn: 'Baca dalam', all: 'Semua', school: 'Berita Sekolah', events: 'Kegiatan', achievements: 'Prestasi', academic: 'Akademik', education: 'Artikel Edukasi', opinion: 'Opini', announcements: 'Pengumuman', latest: 'Berita Terbaru', search: 'Cari berita atau artikel...', read: 'Baca selengkapnya', empty: 'Belum ada artikel dalam bahasa ini atau cocok dengan pencarian.', educationTitle: 'Artikel Edukasi', activities: 'Kegiatan Sekolah', related: 'Artikel Terkait', categories: 'Kategori Artikel', agenda: 'Agenda Sekolah', info: 'Ikuti Kabar Sekolah', back: 'Kembali ke semua berita', share: 'Bagikan', views: 'dibaca', author: 'Ditulis oleh', prev: 'Artikel Sebelumnya', next: 'Artikel Selanjutnya', popular: 'Pilihan Artikel', more: 'Lihat semua', home: 'Beranda', news: 'Artikel & Berita', update: 'Informasi sekolah', save: 'Simpan artikel', copy: 'Salin tautan', topic: 'Topik', agendaVisit: 'Visitasi akreditasi', academicYear: 'Tahun Pelajaran', students: '134 peserta didik', subscribeText: 'Ikuti informasi terbaru, artikel, dan kegiatan sekolah.', infoCenter: 'Pusat Informasi', editorTitle: 'Mau mengirim artikel sekolah?', editorText: 'Tambahkan file Markdown tiga bahasa pada folder content/articles/. Panduan dan format tersedia di project.', contact: 'Hubungi sekolah', ctaTitle: 'Ayo Bergabung Bersama Kami!', ctaText: 'Wujudkan generasi cerdas, beriman, dan berdaya saing bersama SMP Islam Attaufiq.', enroll: 'Daftar PPDB Sekarang', contactUs: 'Hubungi Kami' },
  en: { hero: 'School News<br>SMP Islam Attaufiq', intro: 'The latest updates, activities, achievements, and educational stories in one place.', pageTitle: 'News & Articles — SMP Islam Attaufiq', eyebrow: 'SCHOOL JOURNAL · SMP ISLAM ATTAUFIQ', readIn: 'Read in', all: 'All', school: 'School News', events: 'Activities', achievements: 'Achievements', academic: 'Academic', education: 'Education Articles', opinion: 'Opinion', announcements: 'Announcements', latest: 'Latest News', search: 'Search news or articles...', read: 'Read more', empty: 'No articles are available in this language or match your search.', educationTitle: 'Education Articles', activities: 'School Activities', related: 'Related Articles', categories: 'Article Categories', agenda: 'School Agenda', info: 'Follow School News', back: 'Back to all news', share: 'Share', views: 'reads', author: 'Written by', prev: 'Previous Article', next: 'Next Article', popular: 'Editor’s Picks', more: 'See all', home: 'Home', news: 'News & Articles', update: 'School information', save: 'Save article', copy: 'Copy link', topic: 'Topic', agendaVisit: 'Accreditation visit', academicYear: 'Academic year', students: '134 students', subscribeText: 'Get the latest school news, articles, and activity updates.', infoCenter: 'Information Center', editorTitle: 'Share a school article', editorText: 'Add the three language Markdown files to content/articles/. The project includes templates and instructions.', contact: 'Contact the school', ctaTitle: 'Join Our School!', ctaText: 'Help build a generation that is knowledgeable, faithful, and ready to excel with SMP Islam Attaufiq.', enroll: 'Register for PPDB', contactUs: 'Contact Us' },
  ar: { hero: 'أخبار المدرسة<br>مدرسة SMP Islam Attaufiq', intro: 'آخر الأخبار والأنشطة والإنجازات والمقالات التعليمية في مكان واحد.', pageTitle: 'الأخبار والمقالات — SMP Islam Attaufiq', eyebrow: 'مجلة المدرسة · SMP ISLAM ATTAUFIQ', readIn: 'اقرأ باللغة', all: 'الكل', school: 'أخبار المدرسة', events: 'الأنشطة', achievements: 'الإنجازات', academic: 'أكاديمي', education: 'مقالات تعليمية', opinion: 'آراء', announcements: 'إعلانات', latest: 'أحدث الأخبار', search: 'ابحث عن خبر أو مقال...', read: 'اقرأ المزيد', empty: 'لا توجد مقالات بهذه اللغة أو تطابق البحث.', educationTitle: 'مقالات تعليمية', activities: 'أنشطة المدرسة', related: 'مقالات ذات صلة', categories: 'تصنيفات المقالات', agenda: 'جدول المدرسة', info: 'تابع أخبار المدرسة', back: 'العودة إلى جميع الأخبار', share: 'مشاركة', views: 'قراءة', author: 'بقلم', prev: 'المقال السابق', next: 'المقال التالي', popular: 'اختيارات المحرر', more: 'عرض الكل', home: 'الرئيسية', news: 'الأخبار والمقالات', update: 'معلومات المدرسة', save: 'حفظ المقال', copy: 'نسخ الرابط', topic: 'الموضوع', agendaVisit: 'زيارة الاعتماد', academicYear: 'العام الدراسي', students: '١٣٤ طالباً', subscribeText: 'تابع آخر أخبار المدرسة ومقالاتها وأنشطتها.', infoCenter: 'مركز المعلومات', editorTitle: 'شارك مقالاً مدرسياً', editorText: 'أضف ملفات Markdown باللغات الثلاث إلى content/articles/. يحتوي المشروع على القوالب والإرشادات.', contact: 'تواصل مع المدرسة', ctaTitle: 'انضم إلينا!', ctaText: 'نبني معاً جيلاً متعلماً ومؤمناً ومستعداً للتميز في مدرسة SMP Islam Attaufiq.', enroll: 'التسجيل في PPDB', contactUs: 'اتصل بنا' },
};
const categoryTranslations: Record<string, Record<Language, string>> = {
  Akademik: { id: 'Akademik', en: 'Academic', ar: 'أكاديمي' },
  Kegiatan: { id: 'Kegiatan', en: 'Activities', ar: 'الأنشطة' },
  Prestasi: { id: 'Prestasi', en: 'Achievements', ar: 'الإنجازات' },
  Sekolah: { id: 'Berita Sekolah', en: 'School News', ar: 'أخبار المدرسة' },
  'Artikel Edukasi': { id: 'Artikel Edukasi', en: 'Education Articles', ar: 'مقالات تعليمية' },
  Opini: { id: 'Opini', en: 'Opinion', ar: 'آراء' },
  Pengumuman: { id: 'Pengumuman', en: 'Announcements', ar: 'إعلانات' },
};
function readField(section: string, field: string): string { const escaped = field.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return section.match(new RegExp(`^${escaped}:\\s*(.*)$`, 'im'))?.[1]?.trim().replace(/^['"]|['"]$/g, '') ?? ''; }
function parseArticleFile(source: string): ArticleFile | null {
  const match = source.replace(/^\uFEFF/, '').match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/); if (!match) return null;
  const meta = match[1]; const language = readField(meta, 'language'); if (!languages.includes(language as Language)) return null;
  const body = match[2]; const content = (body.match(/^content:\s*\r?\n([\s\S]*)$/im)?.[1] ?? '').split(/^## (?:id|ar|en)\s*$/im)[0].trim();
  const translation = { title: readField(body, 'title'), excerpt: readField(body, 'excerpt'), content };
  if (!readField(meta, 'slug') || !translation.title || !translation.excerpt || !content) return null;
  return { slug: readField(meta, 'slug'), language: language as Language, category: readField(meta, 'category') || 'Sekolah', published: readField(meta, 'published'), image: readField(meta, 'image'), author: readField(meta, 'author') || 'SMP Islam Attaufiq', featured: readField(meta, 'featured').toLowerCase() === 'true', translation };
}
const articleMap = new Map<string, Article>();
Object.entries(articleSources).forEach(([path, source]) => { if (/\/TEMPLATE\./i.test(path)) return; const file = parseArticleFile(source); if (!file) return; const article = articleMap.get(file.slug) ?? { slug: file.slug, category: file.category, published: file.published, image: file.image, author: file.author, featured: file.featured, translations: {} }; article.translations[file.language] = file.translation; articleMap.set(file.slug, article); });
const articles = [...articleMap.values()].sort((a, b) => b.published.localeCompare(a.published));
function escapeHtml(value: string): string { return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!); }
function imageUrl(name: string): string { return Object.entries(articleImages).find(([path]) => path.endsWith(`/${name}`))?.[1] ?? '/assets/school-building.jpg'; }
function formatDate(date: string, lang: Language): string { const value = new Date(`${date}T12:00:00`); return Number.isNaN(value.valueOf()) ? date : new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : lang === 'ar' ? 'ar' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }).format(value); }
function categoryName(category: string, lang: Language): string { return categoryTranslations[category]?.[lang] ?? category; }
function renderMarkdown(markdown: string): string {
  const inline = (value: string): string => escapeHtml(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  return markdown.trim().split(/\r?\n\s*\r?\n/).map((block) => { const text = block.trim(); if (text.startsWith('### ')) return `<h3>${inline(text.slice(4))}</h3>`; if (text.startsWith('## ')) return `<h2>${inline(text.slice(3))}</h2>`; if (text.startsWith('# ')) return `<h2>${inline(text.slice(2))}</h2>`; if (text.startsWith('> ')) return `<blockquote>${inline(text.slice(2))}</blockquote>`; const lines = text.split(/\r?\n/); if (lines.every((line) => /^[-*]\s+/.test(line))) return `<ul>${lines.map((line) => `<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`).join('')}</ul>`; return `<p>${inline(text).replace(/\r?\n/g, '<br>')}</p>`; }).join('\n');
}
function articleHref(article: Article, lang: Language): string { return `artikel.html?baca=${encodeURIComponent(article.slug)}&bahasa=${lang}`; }
function card(article: Article, lang: Language, featured = false): string {
  const copy = article.translations[lang]; if (!copy) return '';
  return `<article class="news-card${featured ? ' news-card-featured' : ''}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><a class="news-card-image" href="${articleHref(article, lang)}"><img src="${escapeHtml(imageUrl(article.image))}" alt="${escapeHtml(copy.title)}" loading="lazy"></a><div class="news-card-body"><div class="news-card-meta"><span class="news-category">${escapeHtml(categoryName(article.category, lang))}</span><time datetime="${escapeHtml(article.published)}">${escapeHtml(formatDate(article.published, lang))}</time></div><h3><a href="${articleHref(article, lang)}">${escapeHtml(copy.title)}</a></h3><p>${escapeHtml(copy.excerpt)}</p><a class="news-read-link" href="${articleHref(article, lang)}">${ui[lang].read} <span>→</span></a></div></article>`;
}
export function initArtikelPage(): void {
  const app = document.getElementById('artikelApp'); if (!app) return;
  const listView = document.getElementById('artikelListView')!; const readerView = document.getElementById('artikelReaderView')!;
  const featured = document.getElementById('artikelFeatured')!; const grid = document.getElementById('artikelGrid')!;
  const search = document.getElementById('artikelSearch') as HTMLInputElement; const picker = document.getElementById('artikelLanguages')!;
  const sidebar = document.getElementById('newsHomeSidebar')!; let params = new URLSearchParams(location.search);
  const categoryStrip = document.getElementById('newsCategoryStrip')!;
  let lang: Language = languages.includes(params.get('bahasa') as Language) ? params.get('bahasa') as Language : 'id'; let category = '';
  const t = (): Record<string, string> => ui[lang];
  const currentArticles = (): Article[] => articles.filter((a) => !!a.translations[lang]);
  const syncLanguage = (): void => {
    app.dataset.language = lang; app.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang; document.title = t().pageTitle;
    picker.querySelectorAll<HTMLButtonElement>('[data-language]').forEach((b) => { const active = b.dataset.language === lang; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    document.getElementById('artikelHeroTitle')!.innerHTML = t().hero; document.getElementById('artikelHeroDescription')!.textContent = t().intro; document.getElementById('artikelLanguageLabel')!.textContent = t().readIn;
    document.getElementById('latestNewsTitle')!.textContent = t().latest; document.getElementById('educationTitle')!.textContent = t().educationTitle; document.getElementById('schoolActivityTitle')!.textContent = t().activities;
    document.getElementById('artikelEyebrow')!.textContent = t().eyebrow;
    document.getElementById('artikelLanguageLabel')!.parentElement!.setAttribute('aria-label', t().readIn);
    document.getElementById('newsCategoryStrip')!.setAttribute('aria-label', t().categories);
    document.getElementById('artikelEditorTitle')!.textContent = t().editorTitle;
    document.getElementById('artikelEditorText')!.innerHTML = `${t().editorText.split('content/articles/')[0]}<code>content/articles/</code>${t().editorText.split('content/articles/')[1] ?? ''}`;
    document.getElementById('artikelEditorContact')!.innerHTML = `${t().contact} <span aria-hidden="true">→</span>`;
    document.getElementById('artikelCtaTitle')!.textContent = t().ctaTitle;
    document.getElementById('artikelCtaText')!.textContent = t().ctaText;
    document.getElementById('artikelCtaEnroll')!.textContent = t().enroll;
    document.getElementById('artikelCtaContact')!.textContent = t().contactUs;
    search.placeholder = t().search; search.setAttribute('aria-label', t().search);
    const chrome = {
      id: { nav: ['Beranda', 'Profil', 'PPDB', 'Program', 'Kegiatan', 'Prestasi', 'Informasi', 'Lainnya'], sub: [['Profil Sekolah', 'Visi & Misi', 'Akreditasi & NPSN'], ['Beranda PPDB', 'Alur Pendaftaran', 'Jadwal PPDB', 'Daftar PPDB Online'], ['Program Sekolah', 'Program Unggulan', 'Ekstrakurikuler'], ['Pusat Informasi', 'Galeri Kegiatan', 'Kontak Sekolah'], ['Artikel & Berita', 'Pusat Unduhan']], footer: ['Alamat', 'Kontak', 'Ikuti Kami'], tagline: 'Sekolah Islam Berprestasi, Berkarakter, dan Berwawasan Teknologi.', copyright: '© 2026 SMP Islam Attaufiq. All Rights Reserved.', footerLinks: ['Beranda', 'Profil', 'PPDB', 'Kebijakan Privasi', 'Syarat & Ketentuan'], searchLabel: 'Cari informasi PPDB', address: 'Kp. Cikatapis, RT 004/005<br />Desa Pasir Angin, Kec. Megamendung<br />Kab. Bogor', admin: 'Admin PPDB', contact: 'Bpk M. Teguh A, S.Pd.', apply: 'Daftar PPDB', moreLabel: 'Menu lainnya' },
      en: { nav: ['Home', 'Profile', 'Admissions', 'Programs', 'Activities', 'Achievements', 'Information', 'More'], sub: [['School Profile', 'Vision & Mission', 'Accreditation & NPSN'], ['Admissions Home', 'How to Apply', 'Admissions Schedule', 'Apply Online'], ['School Programs', 'Featured Programs', 'Extracurriculars'], ['Information Center', 'Activity Gallery', 'Contact the School'], ['News & Articles', 'Downloads']], footer: ['Address', 'Contact', 'Follow Us'], tagline: 'An Islamic school committed to achievement, character, and technology.', copyright: '© 2026 SMP Islam Attaufiq. All rights reserved.', footerLinks: ['Home', 'Profile', 'Admissions', 'Privacy Policy', 'Terms & Conditions'], searchLabel: 'Search school information', address: 'Cikatapis Village, RT 004/005<br />Pasir Angin Village, Megamendung District<br />Bogor Regency', admin: 'Admissions Admin', contact: 'Mr. M. Teguh A, S.Pd.', apply: 'Apply', moreLabel: 'More menu' },
      ar: { nav: ['الرئيسية', 'المدرسة', 'القبول', 'البرامج', 'الأنشطة', 'الإنجازات', 'المعلومات', 'المزيد'], sub: [['نبذة عن المدرسة', 'الرؤية والرسالة', 'الاعتماد ورقم المدرسة'], ['الرئيسية للقبول', 'خطوات التسجيل', 'جدول التسجيل', 'التسجيل الإلكتروني'], ['برامج المدرسة', 'البرامج المميزة', 'الأنشطة اللاصفية'], ['مركز المعلومات', 'معرض الأنشطة', 'تواصل مع المدرسة'], ['الأخبار والمقالات', 'التنزيلات']], footer: ['العنوان', 'اتصل بنا', 'تابعنا'], tagline: 'مدرسة إسلامية تهتم بالإنجاز والأخلاق والتقنية.', copyright: '© 2026 SMP Islam Attaufiq. جميع الحقوق محفوظة.', footerLinks: ['الرئيسية', 'المدرسة', 'القبول', 'سياسة الخصوصية', 'الشروط والأحكام'], searchLabel: 'ابحث في معلومات المدرسة', address: 'قرية تشيكاتابيس، RT 004/005<br />قرية باسير أنجين، ميغامندونغ<br />بوغور', admin: 'مسؤول القبول', contact: 'الأستاذ M. Teguh A، S.Pd.', apply: 'التقديم', moreLabel: 'قائمة المزيد' },
    }[lang];
    const nav = document.getElementById('navLinks');
    if (nav) {
      nav.setAttribute('aria-label', lang === 'id' ? 'Navigasi Utama' : lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
      const topAnchors = nav.querySelectorAll<HTMLElement>(':scope > a.nav-item');
      [topAnchors[0], topAnchors[1], topAnchors[2]].forEach((el, i) => { if (el) el.textContent = chrome.nav[[0, 4, 5][i]]; });
      nav.querySelectorAll<HTMLButtonElement>(':scope > .nav-dropdown > .nav-dropdown-trigger').forEach((button, i) => {
        if (button.classList.contains('nav-more-trigger')) {
          button.querySelector('span')?.remove();
          button.setAttribute('aria-label', chrome.moreLabel);
          return;
        }
        const text = button.firstChild;
        if (text?.nodeType === Node.TEXT_NODE) text.textContent = `${chrome.nav[[1, 2, 3, 6][i]]} `;
      });
      nav.querySelectorAll<HTMLElement>(':scope > .nav-dropdown').forEach((dropdown, i) => dropdown.querySelectorAll<HTMLElement>('.dropdown-menu a, .dropdown-menu button').forEach((link, j) => { const label = chrome.sub[i]?.[j]; if (label) link.textContent = label; }));
    }
    const searchButton = document.getElementById('openSearchBtn'); if (searchButton) searchButton.setAttribute('aria-label', chrome.searchLabel);
    const signup = document.querySelector<HTMLElement>('.btn-nav-cta span'); if (signup) signup.textContent = chrome.apply;
    const menuButton = document.getElementById('mobileMenuBtn'); if (menuButton) menuButton.setAttribute('aria-label', lang === 'id' ? 'Buka Menu' : lang === 'ar' ? 'افتح القائمة' : 'Open menu');
    const footer = document.querySelector<HTMLElement>('.footer');
    if (footer) {
      footer.querySelectorAll<HTMLElement>('.footer-col h3').forEach((heading, i) => { if (chrome.footer[i]) heading.textContent = chrome.footer[i]; });
      const tagline = footer.querySelector<HTMLElement>('.footer-tagline'); if (tagline) tagline.textContent = chrome.tagline;
      const address = footer.querySelector<HTMLElement>('.footer-address'); if (address) address.innerHTML = chrome.address;
      const admin = footer.querySelector<HTMLElement>('.footer-admin-label'); if (admin) admin.textContent = chrome.admin;
      const contact = footer.querySelector<HTMLElement>('.footer-contact-label'); if (contact) contact.textContent = chrome.contact;
      const copyright = footer.querySelector<HTMLElement>('.footer-bottom > span'); if (copyright) copyright.textContent = chrome.copyright;
      footer.querySelectorAll<HTMLElement>('.footer-links a').forEach((link, i) => { if (chrome.footerLinks[i]) link.textContent = chrome.footerLinks[i]; });
    }
    document.querySelectorAll<HTMLElement>('.mobile-bottom-nav .mbn-item small').forEach((label, i) => {
      const bottomLabels = lang === 'id' ? ['Beranda', 'Artikel', 'Kegiatan', 'Prestasi', 'Lainnya'] : lang === 'en' ? ['Home', 'Articles', 'Activities', 'Awards', 'More'] : ['الرئيسية', 'مقالات', 'أنشطة', 'إنجازات', 'المزيد'];
      if (bottomLabels[i]) label.textContent = bottomLabels[i];
    });
    document.querySelectorAll<HTMLElement>('[data-category-label]').forEach((el) => { const key = el.dataset.categoryLabel!; el.textContent = t()[key] ?? el.textContent; });
    document.querySelectorAll<HTMLElement>('[data-category-label]').forEach((el) => { const button = el.closest('button'); if (button) button.setAttribute('aria-label', el.textContent ?? ''); });
  };
  const sidebarMarkup = (related: Article[] = currentArticles()): string => {
    const picks = related.slice(0, 4); const counts = ['Semua Artikel', 'Akademik', 'Kegiatan', 'Prestasi', 'Sekolah'];
    const catTranslation: Record<string, string> = { 'Semua Artikel': t().all, 'Akademik': t().academic, 'Kegiatan': t().events, 'Prestasi': t().achievements, 'Sekolah': t().school };
    return `<label class="artikel-search news-sidebar-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg><input data-sidebar-search type="search" aria-label="${t().search}" placeholder="${t().search}"></label><section class="news-side-card"><h2>🔥 ${t().popular}</h2>${picks.map((a) => `<a class="news-side-link" href="${articleHref(a, lang)}"><img src="${imageUrl(a.image)}" alt="" loading="lazy"><span><strong>${escapeHtml(a.translations[lang]!.title)}</strong><small>${formatDate(a.published, lang)}</small></span></a>`).join('')}</section><section class="news-side-card"><h2>▤ ${t().categories}</h2><div class="news-side-categories">${counts.map((c) => { const key = c === 'Semua Artikel' ? '' : c; const n = key ? currentArticles().filter((a) => a.category === key).length : currentArticles().length; return `<button type="button" data-article-category="${key}">${catTranslation[c]} <span>${n}</span></button>`; }).join('')}</div></section><section class="news-side-card news-agenda-card"><h2>▦ ${t().agenda}</h2><div class="news-agenda-row"><b>23–24</b><span><strong>${t().agendaVisit}</strong><small>${lang === 'id' ? 'Sep 2026' : lang === 'ar' ? 'سبتمبر 2026' : 'Sep 2026'}</small></span></div><div class="news-agenda-row"><b>2026/27</b><span><strong>${t().academicYear}</strong><small>${t().students}</small></span></div></section><section class="news-subscribe-card"><span class="subscribe-mark">✉</span><h2>${t().info}</h2><p>${t().subscribeText}</p><a href="informasi.html">${t().infoCenter} →</a></section>`;
  };
  const wireSidebar = (root: HTMLElement, onSearch?: (value: string) => void): void => {
    root.querySelector<HTMLInputElement>('[data-sidebar-search]')?.addEventListener('input', (e) => onSearch?.((e.currentTarget as HTMLInputElement).value));
    root.querySelectorAll<HTMLButtonElement>('[data-article-category]').forEach((b) => b.addEventListener('click', () => { category = b.dataset.articleCategory ?? ''; history.pushState({}, '', `artikel.html?bahasa=${lang}`); renderRoute(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  };
  const renderList = (): void => {
    syncLanguage(); const query = search.value.trim().toLocaleLowerCase(lang);
    const matching = currentArticles().filter((a) => { const c = a.translations[lang]!; return (!category || a.category === category) && (!query || `${c.title} ${c.excerpt} ${categoryName(a.category, lang)}`.toLocaleLowerCase(lang).includes(query)); });
    const lead = matching.find((a) => a.featured) ?? matching[0]; featured.innerHTML = lead ? card(lead, lang, true) : ''; grid.innerHTML = matching.filter((a) => a !== lead).map((a) => card(a, lang)).join(''); grid.hidden = matching.length < 2;
    const empty = document.getElementById('artikelEmpty')!; empty.hidden = matching.length > 0; empty.textContent = t().empty;
    document.querySelectorAll<HTMLButtonElement>('#newsCategoryStrip [data-article-category]').forEach((b) => b.classList.toggle('active', (b.dataset.articleCategory ?? '') === category));
    const ed = document.getElementById('educationCards')!; ed.innerHTML = currentArticles().filter((a) => ['Akademik', 'Edukasi'].includes(a.category)).slice(0, 3).map((a) => card(a, lang)).join('') || currentArticles().filter((a) => a.category !== 'Prestasi').slice(0, 3).map((a) => card(a, lang)).join('');
    const activities = document.getElementById('activityCards')!; activities.innerHTML = currentArticles().filter((a) => ['Kegiatan', 'Prestasi'].includes(a.category)).slice(0, 3).map((a) => card(a, lang)).join('');
    sidebar.innerHTML = sidebarMarkup(matching); wireSidebar(sidebar, (value) => { search.value = value; renderList(); });
    document.querySelectorAll<HTMLButtonElement>('#newsCategoryStrip [data-article-category]').forEach((b) => b.onclick = () => { category = b.dataset.articleCategory ?? ''; renderList(); });
  };
  const renderReader = (slug: string): void => {
    const article = articles.find((a) => a.slug === slug); const copy = article?.translations[lang];
    if (!article || !copy) { readerView.hidden = true; listView.hidden = false; renderList(); return; }
    listView.hidden = true; readerView.hidden = false; categoryStrip.hidden = true; syncLanguage(); const related = currentArticles().filter((a) => a.slug !== slug);
    readerView.innerHTML = `<div class="news-reader-layout" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><article class="news-reader"><nav class="news-breadcrumb" aria-label="${t().news}"><a href="index.html">${t().home}</a><span>›</span><a href="artikel.html?bahasa=${lang}">${t().news}</a><span>›</span><span>${escapeHtml(categoryName(article.category, lang))}</span></nav><div class="news-reader-content"><div class="news-card-meta"><span class="news-category">${escapeHtml(categoryName(article.category, lang))}</span></div><h1>${escapeHtml(copy.title)}</h1><p class="news-reader-deck">${escapeHtml(copy.excerpt)}</p><div class="news-reader-actions"><span>▦ ${formatDate(article.published, lang)}</span><span>◉ ${t().update}</span><button type="button" data-share-article>↗ ${t().share}</button><button type="button" class="save-article" aria-label="${t().save}">♧</button><button type="button" class="reader-more-button" aria-label="${t().copy}" data-copy-article>•••</button></div></div><img class="news-reader-cover" src="${imageUrl(article.image)}" alt="${escapeHtml(copy.title)}"><div class="news-reader-content"><p class="news-byline"><strong>${t().author} ${escapeHtml(article.author)}</strong></p><div class="news-prose">${renderMarkdown(copy.content)}</div><div class="news-reader-tags"><span>◆ ${t().topic}</span><b>${escapeHtml(categoryName(article.category, lang))}</b><b>SMP Islam Attaufiq</b></div><nav class="news-article-pagination" aria-label="${t().related}">${related[0] ? `<a href="${articleHref(related[0], lang)}"><small>← ${t().prev}</small><strong>${escapeHtml(related[0].translations[lang]!.title)}</strong></a>` : '<span></span>'}${related[1] ? `<a href="${articleHref(related[1], lang)}"><small>${t().next} →</small><strong>${escapeHtml(related[1].translations[lang]!.title)}</strong></a>` : ''}</nav><a class="reader-back-link reader-back-bottom" href="artikel.html?bahasa=${lang}">← ${t().back}</a></div></article><aside class="news-reader-sidebar">${sidebarMarkup(related)}</aside></div>`;
    wireSidebar(readerView);
    readerView.querySelectorAll<HTMLAnchorElement>('.reader-back-link').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); history.pushState({}, '', a.href); renderRoute(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    readerView.querySelector<HTMLButtonElement>('[data-share-article]')?.addEventListener('click', async () => { if (navigator.share) await navigator.share({ title: copy.title, url: location.href }); else await navigator.clipboard?.writeText(location.href); });
    readerView.querySelector<HTMLButtonElement>('[data-copy-article]')?.addEventListener('click', async () => { await navigator.clipboard?.writeText(location.href); });
    readerView.querySelectorAll<HTMLButtonElement>('.save-article').forEach((b) => b.onclick = () => { b.classList.toggle('saved'); b.textContent = b.classList.contains('saved') ? '♥' : '♧'; });
  };
  function renderRoute(): void { params = new URLSearchParams(location.search); const chosen = params.get('bahasa'); if (languages.includes(chosen as Language)) lang = chosen as Language; const slug = params.get('baca'); if (slug) renderReader(slug); else { readerView.hidden = true; categoryStrip.hidden = false; listView.hidden = false; renderList(); } }
  picker.querySelectorAll<HTMLButtonElement>('[data-language]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.language as Language; const next = new URLSearchParams(location.search); next.set('bahasa', lang); history.pushState({}, '', `${location.pathname}?${next}`); renderRoute(); }));
  search.addEventListener('input', renderList); document.querySelectorAll<HTMLButtonElement>('#newsCategoryStrip [data-article-category]').forEach((b) => b.addEventListener('click', () => { category = b.dataset.articleCategory ?? ''; renderList(); })); window.addEventListener('popstate', renderRoute); renderRoute();
}
