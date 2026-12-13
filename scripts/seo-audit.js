// On-page SEO audit for every URL in /sitemap.xml.
// Usage: start the site (npm start), then run:  npm run seo
// Optional: BASE_URL=http://localhost:3000 npm run seo
const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i')); return m ? m[1] : null; };
const meta = (html, key, val) => {
  const tag = (html.match(new RegExp(`<meta[^>]+${key}="${val}"[^>]*>`, 'i')) || [])[0];
  return tag ? attr(tag, 'content') : null;
};

async function get(path, opts = {}) {
  const res = await fetch(path.startsWith('http') ? path : BASE + path, { redirect: 'manual', ...opts });
  return { status: res.status, headers: res.headers, body: await res.text() };
}

async function auditPage(url, linkCache) {
  const path = url.replace(/^https?:\/\/[^/]+/, '');
  const { status, body: html } = await get(path);
  const checks = [];
  const ok = (name, pass, info = '') => checks.push({ name, pass: !!pass, info });

  ok('HTTP 200', status === 200, status);
  const title = ((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '').trim().replace(/&amp;/g, '&');
  ok('Title 30–60 chars', title.length >= 30 && title.length <= 60, `${title.length}: ${title}`);
  const desc = meta(html, 'name', 'description') || '';
  ok('Meta description 120–160 chars', desc.length >= 120 && desc.length <= 160, `${desc.length}`);
  const h1s = html.match(/<h1[\s>][\s\S]*?<\/h1>/gi) || [];
  ok('Exactly one H1', h1s.length === 1, h1s.length);
  const h1 = strip(h1s[0] || '');
  ok('H1 20–70 chars', h1.length >= 20 && h1.length <= 70, `${h1.length}: ${h1}`);

  const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => +m[1]);
  let skip = null;
  for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) { skip = `h${levels[i - 1]}→h${levels[i]}`; break; }
  ok('Heading order (no skipped levels)', !skip && levels[0] === 1, skip || (levels[0] !== 1 ? `first is h${levels[0]}` : ''));
  ok('Has H2 sub-headings', levels.includes(2));

  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]*>/i) || [])[0];
  ok('Canonical URL (absolute)', canonical && /^https?:\/\//.test(attr(canonical, 'href')), canonical ? attr(canonical, 'href') : '');
  ok('<html lang>', /<html[^>]+lang="[a-z-]+"/i.test(html));
  ok('Meta viewport', !!meta(html, 'name', 'viewport'));
  ok('Meta charset', /<meta charset=/i.test(html));
  const robots = meta(html, 'name', 'robots') || '';
  ok('Meta robots index,follow', /index/.test(robots) && !/noindex/.test(robots), robots);
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:site_name']) ok(`Open Graph ${p}`, !!meta(html, 'property', p));
  ok('Twitter card', !!meta(html, 'name', 'twitter:card'));
  ok('Favicon', /<link[^>]+rel="icon"/i.test(html));
  ok('Apple touch icon', /<link[^>]+rel="apple-touch-icon"/i.test(html));

  const imgs = html.match(/<img[^>]*>/gi) || [];
  const noAlt = imgs.filter((t) => !attr(t, 'alt'));
  ok('All images have alt text', noAlt.length === 0, noAlt.length);
  const noSize = imgs.filter((t) => !attr(t, 'width') || !attr(t, 'height'));
  ok('All images have width/height', noSize.length === 0, noSize.length);

  const anchors = [...html.matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/gi)];
  const empty = anchors.filter((m) => !strip(m[2]) && !/aria-label="[^"]+"/.test(m[1]) && !/<img[^>]+alt="[^"]+"/i.test(m[2]));
  ok('No links without text', empty.length === 0, empty.map((m) => attr(' ' + m[1], 'href')).join(', '));
  const hashLinks = anchors.filter((m) => /href="#"/.test(m[1]));
  ok('No placeholder "#" links', hashLinks.length === 0, hashLinks.length);
  ok('No inline style attributes', !/\sstyle="/i.test(html), (html.match(/\sstyle="/gi) || []).length);

  const text = strip(html.replace(/<(header|footer|nav)[\s\S]*?<\/\1>/gi, ' '));
  const words = text.split(' ').filter(Boolean).length;
  ok('Content ≥ 300 words', words >= 300, words);
  const ratio = (strip(html).length / html.length) * 100;
  ok('Text/HTML ratio ≥ 10%', ratio >= 10, ratio.toFixed(1) + '%');
  ok('HTML size < 100 KB', html.length < 100 * 1024, Math.round(html.length / 1024) + ' KB');

  const faqCount = (html.match(/<details[\s>]/gi) || []).length;
  ok('At least 12 FAQs', faqCount >= 12, faqCount);

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  let ldOk = ld.length > 0;
  try { ld.forEach((m) => JSON.parse(m[1])); } catch { ldOk = false; }
  ok('Structured data (valid JSON-LD)', ldOk, ld.length);
  ok('Breadcrumb structured data', path === '/' || /"BreadcrumbList"/.test(html));

  const internal = [...new Set(anchors.map((m) => attr(' ' + m[1], 'href')).filter((h) => h && h.startsWith('/')))];
  ok('Has internal links', internal.length >= 5, internal.length);
  const broken = [];
  for (const h of internal) {
    const key = h.split('#')[0].split('?')[0];
    if (!linkCache.has(key)) linkCache.set(key, (await get(key)).status);
    if (linkCache.get(key) >= 400) broken.push(h);
  }
  ok('No broken internal links', broken.length === 0, broken.join(', '));
  const extBlank = anchors.filter((m) => /target="_blank"/.test(m[1]) && !/rel="[^"]*noopener/.test(m[1]));
  ok('External _blank links use rel=noopener', extBlank.length === 0, extBlank.length);

  return { path, title, desc, checks };
}

(async () => {
  const site = [];
  const sitewide = (name, pass, info = '') => site.push({ name, pass: !!pass, info });
  const robots = await get('/robots.txt');
  sitewide('robots.txt', robots.status === 200 && /Sitemap:/i.test(robots.body));
  const sm = await get('/sitemap.xml');
  const urls = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  sitewide('sitemap.xml', sm.status === 200 && urls.length > 0, urls.length + ' URLs');
  const gz = await get('/', { headers: { 'Accept-Encoding': 'gzip' } });
  sitewide('GZIP compression', /gzip|br/.test(gz.headers.get('content-encoding') || ''));
  sitewide('Hides X-Powered-By', !gz.headers.get('x-powered-by'));
  sitewide('X-Content-Type-Options header', gz.headers.get('x-content-type-options') === 'nosniff');
  sitewide('/favicon.ico', (await get('/favicon.ico')).status === 200);
  sitewide('404 page returns 404', (await get('/this-page-does-not-exist/')).status === 404);
  const css = await get('/css/style.css');
  sitewide('CSS minified', css.body.split('\n').length < 20, css.body.split('\n').length + ' lines');
  sitewide('Static cache headers', /max-age=\d{4,}/.test(css.headers.get('cache-control') || ''));

  const linkCache = new Map();
  const pages = [];
  for (const u of urls) pages.push(await auditPage(u, linkCache));

  const dupe = (k) => { const seen = {}; pages.forEach((p) => (seen[p[k]] = (seen[p[k]] || 0) + 1)); return Object.entries(seen).filter(([, n]) => n > 1).map(([v]) => v); };
  sitewide('Unique titles', dupe('title').length === 0, dupe('title').join(' | '));
  sitewide('Unique meta descriptions', dupe('desc').length === 0, dupe('desc').length);

  let total = 0, passed = 0;
  console.log('\n=== SITE-WIDE ===');
  site.forEach((c) => { total++; if (c.pass) passed++; console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.name}${c.pass ? '' : '  → ' + c.info}`); });
  for (const p of pages) {
    const fails = p.checks.filter((c) => !c.pass);
    const score = Math.floor(((p.checks.length - fails.length) / p.checks.length) * 100);
    total += p.checks.length; passed += p.checks.length - fails.length;
    console.log(`\n[${score}/100] ${p.path}`);
    fails.forEach((c) => console.log(`   FAIL ${c.name}  → ${c.info}`));
  }
  const overall = Math.floor((passed / total) * 100);
  console.log(`\nOVERALL ON-PAGE SEO SCORE: ${overall}/100  (${passed}/${total} checks passed on ${pages.length} pages)\n`);
  process.exitCode = overall === 100 ? 0 : 1;
})();
