interface ArticleTranslation {
  title: string;
  excerpt: string;
  content: string;
}
interface Article {
  slug: string;
  category: string;
  published: string;
  image: string;
  author: string;
  featured: boolean;
  translations: Record<'id' | 'ar' | 'en', ArticleTranslation>;
}
const articleSources = import.meta.glob<string>('../content/articles/*.md', { eager: true, query: '?raw', import: 'default' });
const articleImages = import.meta.glob<string>('../assets/galeri/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const languages = ['id', 'ar', 'en'] as const;
type Language = typeof languages[number];

function readField(section: string, field: string): string {
  const escaped = field.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return section.match(new RegExp(`^${escaped}:\\s*(.*)$`, 'im'))?.[1]?.trim().replace(/^['"]|['"]$/g, '') ?? '';
}
function parseArticle(source: string): Article | null {
  source = source.replace(/^\uFEFF/, '');
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/);
  if (!match) return null;
  const meta = match[1];
  const slug = readField(meta, 'slug');
  const translations = {} as Article['translations'];
  for (const lang of languages) {
    const section = match[2].match(new RegExp(`(?:^|\\n)## ${lang}\\s*\\n([\\s\\S]*?)(?=\\n## (?:id|ar|en)\\s*$|$)`, 'i'))?.[1] ?? '';
    const content = section.match(/^content:\s*\r?\n([\s\S]*)$/im)?.[1]?.trim() ?? '';
    const title = readField(section, 'title');
    const excerpt = readField(section, 'excerpt');
    if (title && excerpt && content) translations[lang] = { title, excerpt, content };
  }
  if (!slug || languages.some((lang) => !translations[lang])) return null;
  return {
    slug,
    category: readField(meta, 'category') || 'Sekolah',
    published: readField(meta, 'published'),
    image: readField(meta, 'image'),
    author: readField(meta, 'author') || 'SMP Islam Attaufiq',
    featured: readField(meta, 'featured').toLowerCase() === 'true',
    translations,
  };
}
const articles = Object.entries(articleSources)
  .map(([path, source]) => path.endsWith('/TEMPLATE.md') || path.endsWith('/README.md') ? null : parseArticle(source))
  .filter((article): article is Article => article !== null)
  .sort((a, b) => b.published.localeCompare(a.published));
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
}
function imageUrl(name: string): string {
  const entry = Object.entries(articleImages).find(([path]) => path.endsWith(`/${name}`));
  return entry?.[1] ?? '/assets/school-building.jpg';
}
function formatDate(date: string, lang: Language): string {
  const locale = lang === 'id' ? 'id-ID' : lang === 'ar' ? 'ar' : 'en-US';
  const value = new Date(`${date}T12:00:00`);
  return Number.isNaN(value.valueOf()) ? date : new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(value);
}
function renderMarkdown(markdown: string): string {
  const inline = (value: string): string => escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
  return markdown.trim().split(/\r?\n\s*\r?\n/).map((block) => {
    const text = block.trim();
    if (!text) return '';
    if (text.startsWith('### ')) return `<h3>${inline(text.slice(4))}</h3>`;
    if (text.startsWith('## ')) return `<h2>${inline(text.slice(3))}</h2>`;
    if (text.startsWith('# ')) return `<h2>${inline(text.slice(2))}</h2>`;
    if (text.startsWith('> ')) return `<blockquote>${inline(text.slice(2))}</blockquote>`;
    const lines = text.split(/\r?\n/);
    if (lines.every((line) => /^[-*]\s+/.test(line))) return `<ul>${lines.map((line) => `<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`).join('')}</ul>`;
    return `<p>${inline(text).replace(/\r?\n/g, '<br>')}</p>`;
  }).join('\n');
}
function articleCard(article: Article, lang: Language, featured = false): string {
  const copy = article.translations[lang];
  return `<article class="news-card${featured ? ' news-card-featured' : ''}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
    <a class="news-card-image" href="artikel.html?baca=${encodeURIComponent(article.slug)}&bahasa=${lang}" aria-label="${escapeHtml(copy.title)}"><img src="${escapeHtml(imageUrl(article.image))}" alt="${escapeHtml(copy.title)}" loading="lazy"></a>
    <div class="news-card-body"><div class="news-card-meta"><span class="news-category">${escapeHtml(article.category)}</span><time datetime="${escapeHtml(article.published)}">${escapeHtml(formatDate(article.published, lang))}</time></div>
      <h2><a href="artikel.html?baca=${encodeURIComponent(article.slug)}&bahasa=${lang}">${escapeHtml(copy.title)}</a></h2><p>${escapeHtml(copy.excerpt)}</p>
      <a class="news-read-link" href="artikel.html?baca=${encodeURIComponent(article.slug)}&bahasa=${lang}">${lang === 'id' ? 'Baca selengkapnya' : lang === 'ar' ? 'اقرأ المزيد' : 'Read more'} <span aria-hidden="true">→</span></a></div>
  </article>`;
}
export function initArtikelPage(): void {
  const app = document.getElementById('artikelApp');
  if (!app) return;
  const listView = document.getElementById('artikelListView');
  const readerView = document.getElementById('artikelReaderView');
  const featured = document.getElementById('artikelFeatured');
  const grid = document.getElementById('artikelGrid');
  const search = document.getElementById('artikelSearch') as HTMLInputElement | null;
  const languagePicker = document.getElementById('artikelLanguages');
  const more = document.getElementById('artikelMoreMenu');
  const menuButton = document.getElementById('artikelMoreButton');
  if (!listView || !readerView || !featured || !grid || !languagePicker) return;
  const params = new URLSearchParams(location.search);
  let lang = languages.includes(params.get('bahasa') as Language) ? params.get('bahasa') as Language : 'id';
  let category = '';
  const setLangUi = (): void => {
    app.dataset.language = lang;
    languagePicker.querySelectorAll<HTMLButtonElement>('button[data-language]').forEach((button) => {
      const active = button.dataset.language === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };
  const renderList = (): void => {
    const query = search?.value.trim().toLocaleLowerCase(lang) ?? '';
    const matching = articles.filter((article) => {
      const copy = article.translations[lang];
      return (!category || article.category === category) && (!query || `${copy.title} ${copy.excerpt} ${article.category}`.toLocaleLowerCase(lang).includes(query));
    });
    const lead = matching.find((article) => article.featured) ?? matching[0];
    featured.innerHTML = lead ? articleCard(lead, lang, true) : '';
    grid.innerHTML = matching.filter((article) => article !== lead).map((article) => articleCard(article, lang)).join('');
    grid.hidden = matching.length < 2;
    const empty = document.getElementById('artikelEmpty');
    if (empty) empty.hidden = matching.length > 0;
    document.querySelectorAll<HTMLButtonElement>('[data-article-category]').forEach((button) => {
      button.classList.toggle('active', (button.dataset.articleCategory ?? '') === category);
    });
    setLangUi();
  };
  const showArticle = (slug: string): void => {
    const article = articles.find((entry) => entry.slug === slug);
    if (!article) { renderList(); return; }
    const copy = article.translations[lang];
    listView.hidden = true;
    readerView.hidden = false;
    readerView.innerHTML = `<article class="news-reader" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
      <a class="reader-back-link" href="artikel.html?bahasa=${lang}">← ${lang === 'id' ? 'Kembali ke semua berita' : lang === 'ar' ? 'العودة إلى الأخبار' : 'Back to all news'}</a>
      <img class="news-reader-cover" src="${escapeHtml(imageUrl(article.image))}" alt="${escapeHtml(copy.title)}">
      <div class="news-reader-content"><div class="news-card-meta"><span class="news-category">${escapeHtml(article.category)}</span><time datetime="${escapeHtml(article.published)}">${escapeHtml(formatDate(article.published, lang))}</time></div>
      <h1>${escapeHtml(copy.title)}</h1><p class="news-reader-deck">${escapeHtml(copy.excerpt)}</p><p class="news-byline">${escapeHtml(article.author)}</p><div class="news-prose">${renderMarkdown(copy.content)}</div></div>
      <a class="reader-back-link reader-back-bottom" href="artikel.html?bahasa=${lang}">← ${lang === 'id' ? 'Kembali ke semua berita' : lang === 'ar' ? 'العودة إلى الأخبار' : 'Back to all news'}</a></article>`;
    readerView.querySelectorAll<HTMLAnchorElement>('.reader-back-link').forEach((link) => link.addEventListener('click', (event) => {
      event.preventDefault(); history.pushState({}, '', link.href); readerView.hidden = true; listView.hidden = false; renderList(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
    setLangUi();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const renderRoute = (): void => {
    const current = new URLSearchParams(location.search);
    const selected = current.get('bahasa');
    if (languages.includes(selected as Language)) lang = selected as Language;
    const slug = current.get('baca');
    if (slug) showArticle(slug);
    else { readerView.hidden = true; listView.hidden = false; renderList(); }
  };
  languagePicker.querySelectorAll<HTMLButtonElement>('button[data-language]').forEach((button) => button.addEventListener('click', () => {
    const next = button.dataset.language as Language;
    if (!languages.includes(next)) return;
    lang = next;
    const current = new URLSearchParams(location.search);
    current.set('bahasa', lang);
    history.pushState({}, '', `${location.pathname}?${current.toString()}`);
    renderRoute();
  }));
  search?.addEventListener('input', renderList);
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    more?.toggleAttribute('hidden', !open);
  });
  more?.querySelectorAll<HTMLButtonElement>('[data-article-category]').forEach((button) => button.addEventListener('click', () => {
    category = button.dataset.articleCategory ?? '';
    more.toggleAttribute('hidden', true);
    menuButton?.setAttribute('aria-expanded', 'false');
    renderList();
  }));
  document.addEventListener('click', (event) => {
    if (more && menuButton && !more.contains(event.target as Node) && !menuButton.contains(event.target as Node)) {
      more.hidden = true; menuButton.setAttribute('aria-expanded', 'false');
    }
  });
  window.addEventListener('popstate', renderRoute);
  renderRoute();
}
