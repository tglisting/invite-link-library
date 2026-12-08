// Invite Link Library — Eleventy. Cada item é src/listings/<slug>.md (front matter com o item em JSON).
export default function (cfg) {
  cfg.addPassthroughCopy({ 'src/css': 'css' });
  cfg.addPassthroughCopy('src/*.txt'); // <INDEXNOW_KEY>.txt na raiz do site (prova de posse do IndexNow)
  cfg.addCollection('listings', (api) => api.getFilteredByGlob('src/listings/*.md').sort((a, b) => Date.parse(b.data.tg.created_at) - Date.parse(a.data.tg.created_at)));
  for (const t of ['channel', 'group', 'bot']) cfg.addCollection(t, (api) => api.getFilteredByGlob('src/listings/*.md').filter((p) => p.data.tg.type === t).sort((a, b) => Date.parse(b.data.tg.created_at) - Date.parse(a.data.tg.created_at)));
  cfg.addFilter('head', (arr, n) => (Array.isArray(arr) ? arr.slice(0, n) : arr));
  cfg.addFilter('date', (iso) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso)));
  cfg.addFilter('callno', (tg) => `${{ channel: 'CH', group: 'GR', bot: 'BT' }[tg.type]} ${tg.category.slice(0, 3).toUpperCase()}.${tg.slug.slice(0, 4).toUpperCase()}`);
  cfg.addFilter('hue', (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h % 360; });
  return { dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' }, markdownTemplateEngine: false, htmlTemplateEngine: 'njk' };
}
