const path = require('path');
const fs = require('fs');
const express = require('express');
const compression = require('compression');

const site = require('./config/site');
const services = require('./data/services');
const locations = require('./data/locations');
const { faqs, testimonials, offers, steps, posts } = require('./data/content');
const FAQ = require('./data/faqs');
const SEO = require('./lib/seo-content'); // content section above the FAQ // FAQ.build(pageSpecific, tags) → 12+ FAQs per page
posts.sort((a, b) => b.date.localeCompare(a.date)); // newest first everywhere

// Attach photos (file names, alt text) – see data/images.js
const { serviceImage, locationImage, postImage, heroImages } = require('./lib/images');
services.all.forEach((s) => { s.img = serviceImage(s); });
locations.forEach((l, i) => { l.img = locationImage(l, i); });
posts.forEach((p, i) => { p.img = postImage(p, i); });

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(compression());

// Basic security headers (also checked by SEO tools)
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  next();
});

// One URL per page: /services -> /services/ (301)
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.endsWith('/') && !path.extname(req.path)) {
    const q = req.url.slice(req.path.length);
    return res.redirect(301, req.path + '/' + q);
  }
  next();
});

// Serve a minified copy of the stylesheet (source stays readable)
const minCss = fs.readFileSync(path.join(__dirname, 'styles', 'style.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim();
// Version tag changes whenever the CSS changes, so browsers never use a stale copy
app.locals.cssVersion = require('crypto').createHash('md5').update(minCss).digest('hex').slice(0, 8);
app.get('/css/style.css',(req, res) => res.type('text/css').set('Cache-Control', 'public, max-age=31536000, immutable').send(minCss));

app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));
app.use(express.urlencoded({ extended: false }));

// Data available in every template
app.locals.site = site;
app.locals.menuServices = services.menu;
app.locals.allLocations = locations;
app.locals.recentPosts = posts.slice(0, 5);
app.locals.waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text || site.whatsappText)}`;
const TG_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13 1.4 11.5c-1-.3-1.1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z"/></svg>';
app.locals.tgIcon = TG_ICON;
app.locals.tgBtn = (cls = '', label = 'Telegram') =>
  `<a href="${site.telegram}" target="_blank" rel="noopener" class="btn btn--tg ${cls}">${TG_ICON} ${label}</a>`;
app.locals.inr = (n) => n == null ? 'Price on request' : '₹' + Number(n).toLocaleString('en-IN');

app.use((req, res, next) => {
  res.locals.path = req.path;
  res.locals.canonical = site.domain + req.path;
  res.locals.noindex = false;
  res.locals.ogType = 'website';
  res.locals.seoContent = null;
  res.locals.pageFaqs = null; // set per page – rendered above the footer
  res.locals.faqTitle = 'Frequently Asked Questions';
  res.locals.ogImage = null; // { src, alt } – page photo used for og:image
  next();
});

// Build a meta description of at most 160 characters from sentences.
const metaDesc = (...parts) => parts.reduce((acc, p) => {
  const next = acc ? `${acc} ${p}` : p;
  return next.length <= 160 ? next : acc;
}, '');

const page = (view, data = {}) => (req, res) => res.render(view, data);
const N = site.name;

// ---------- Pages ----------
app.get('/', page('home', {
  title: `Full Body Spa Center in Mumbai | ${N}`,
  description: `${N} is a full body spa center in Mumbai, by Marol Naka Metro – Swedish, Thai, deep tissue & couple massage from ₹${site.startingPrice}. Open daily.`,
  featured: services.featured, grid: services.grid, offers, steps, testimonials, heroImages,
  seoContent: SEO.home(), pageFaqs: FAQ.build([], ['general', 'services', 'location']), faqTitle: 'Full Body Spa Center in Mumbai – FAQs', ogImage: { src: heroImages[0].src, alt: heroImages[0].alt, w: 1920, h: 1080 },
}));

app.get('/services/', page('services', {
  title: `Massage & Spa Services in Andheri East | ${N}`,
  description: `Explore ${services.all.length} massage & spa therapies at ${N}, Andheri East – Swedish, Thai, deep tissue, hot stone, couple massage and more from ₹1200.`,
  featured: services.featured, all: services.all, testimonials,
  seoContent: SEO.pages.services(), pageFaqs: FAQ.build([], ['services', 'price', 'general']), faqTitle: 'Massage Services – FAQs',
}));

app.get('/services/:slug/', (req, res, next) => {
  const service = services.bySlug(req.params.slug);
  if (!service) return next();
  res.render('service', {
    title: `${service.name} in Andheri East | ${N}`,
    description: metaDesc(`${service.name} in Andheri East, Mumbai at ${N}.`, service.short, service.price == null ? 'Availability and pricing confirmed on request.' : `${service.duration} from ₹${service.price}.`, `Call ${site.phone}.`, 'Book today.'),
    service, others: services.all.filter((s) => s.slug !== service.slug),
    seoContent: SEO.service(service), pageFaqs: FAQ.forService(service), faqTitle: `${service.name} – FAQs`,
    ogType: 'article', ogImage: service.img,
  });
});

app.get('/pricing/', page('pricing', {
  title: `Spa & Massage Price List in Andheri East | ${N}`,
  description: `See the full ${N} price list – full body massage from ₹1500, head & foot massage from ₹1200 and couple massage at ₹4000. No hidden charges.`,
  all: services.all,
  seoContent: SEO.pages.pricing(), pageFaqs: FAQ.build([], ['price', 'offers', 'services']), faqTitle: 'Spa Prices – FAQs',
}));

app.get('/location/', page('location', {
  title: `Full Body Spa Center Near You in Mumbai | ${N}`,
  description: `Find the full body spa center near you – routes to ${N}, Andheri East, from Marol, Powai, the airport and Western line stations, Churchgate to Virar.`,
  locations, featured: services.menu.slice(0, 6),
  seoContent: SEO.pages.location(), pageFaqs: FAQ.build([], ['location', 'contact', 'general']), faqTitle: 'Spa Location & Directions – FAQs',
}));

app.get('/location/:slug/', (req, res, next) => {
  const loc = locations.find((l) => l.slug === req.params.slug);
  if (!loc) return next();
  res.render('location-detail', {
    title: `${loc.title} | ${N}`.length <= 60 ? `${loc.title} | ${N}` : loc.title,
    description: metaDesc(loc.metaDesc),
    loc, locations, ogImage: loc.img, seoContent: SEO.location(loc),
    pageFaqs: FAQ.build([
      { q: `Which is the best full body spa center ${loc.area === 'Marol' ? 'in' : 'near'} ${loc.area}?`, a: `${N} is a full body spa center in Andheri East near Marol Naka Metro, open every day from 10 AM to 10 PM. Guests from ${loc.area} choose us for trained therapists, private hygienic rooms and clear prices from ₹${site.startingPrice}. Call ${site.phone} to book.` },
      ...loc.faqs,
    ], ['location', 'booking', 'general']),
    faqTitle: `Full Body Spa Center ${loc.area === 'Marol' ? 'in' : 'Near'} ${loc.area} – FAQs`,
    popular: loc.popular.map((slug) => services.all.find((s) => s.slug === slug)).filter(Boolean),
  });
});

app.get('/spa-offers/', page('offers', {
  title: `Spa Offers & Massage Deals in Andheri East | ${N}`,
  description: `Save on your next massage at ${N} – 20% off couple massage on weekdays, 15% off for first-time guests and happy-hour deals in Andheri East.`,
  offers,
  seoContent: SEO.pages.offers(), pageFaqs: FAQ.build([], ['offers', 'price', 'booking']), faqTitle: 'Spa Offers – FAQs',
}));

app.get('/about-us/', page('about', {
  title: `About ${N} – Full Body Spa in Andheri East`,
  description: `Learn about ${N} in Andheri East, Mumbai – trained therapists, hygienic private rooms and honest prices. Meet the team behind your relaxation.`,
  testimonials,
  seoContent: SEO.pages.about(), pageFaqs: FAQ.build([], ['about', 'general']), faqTitle: `About ${N} – FAQs`,
}));

app.get('/gallery/', page('gallery', {
  title: `Massage & Spa Gallery | ${N}, Andheri East`,
  description: `Photos of the massage therapies at ${N}, Andheri East – Swedish, deep tissue, Thai, hot stone, couple and foot massage. Tap a photo for prices.`,
  gallery: services.all.filter((s) => s.img),
  seoContent: SEO.pages.gallery(), pageFaqs: FAQ.build([], ['gallery', 'about', 'services']), faqTitle: 'Our Spa & Therapies – FAQs',
}));

app.get('/contact-us/', page('contact', {
  title: `Contact ${N} – Spa in Andheri East, Mumbai`,
  description: `Contact ${N} near Marol Metro, Andheri East. Call or WhatsApp ${site.phone}, open daily 10 AM–10 PM. Get directions or send us a message.`,
  seoContent: SEO.pages.contact(), pageFaqs: FAQ.build([], ['contact', 'location', 'booking']), faqTitle: 'Contact & Directions – FAQs',
}));

// The booking page was retired – old links go to Contact
app.get('/booking/', (req, res) => res.redirect(301, '/contact-us/'));

app.get('/blog/', page('blog', {
  title: `Spa & Massage Tips Blog | ${N} Andheri East`,
  description: `Read massage, spa and wellness tips from the therapists at ${N}, Andheri East – how to choose a massage, aftercare advice, offers and more.`,
  posts,
  seoContent: SEO.pages.blog(), pageFaqs: FAQ.build([], ['blog', 'services', 'general']), faqTitle: 'Massage Tips – FAQs',
}));

// ---------- Form handling ----------
const FIELDS = {
  booking: { name: 'Name', phone: 'Phone', service: 'Therapy', date: 'Date', time: 'Time', guests: 'Guests', notes: 'Notes' },
  contact: { name: 'Name', phone: 'Phone', email: 'Email', message: 'Message' },
};

// Keep a local copy (best effort – hosting like Vercel has a read-only disk, so /tmp is used there)
const saveSubmission = (type, data) => {
  try {
    const file = process.env.VERCEL ? '/tmp/submissions.json' : path.join(__dirname, 'data', 'submissions.json');
    let list = [];
    try { list = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* first entry */ }
    list.push({ type, at: new Date().toISOString(), ...data });
    fs.writeFileSync(file, JSON.stringify(list, null, 2));
  } catch (err) {
    console.error('Could not save submission:', err.message);
  }
};

// Email the submission to site.notifyEmail via FormSubmit (https://formsubmit.co).
// The very first message triggers a one-time activation email that must be confirmed.
const emailSubmission = async (type, data) => {
  const payload = {
    _subject: type === 'booking'
      ? `New booking request – ${data.Name} – ${data.Therapy || ''} ${data.Date || ''} ${data.Time || ''}`.trim()
      : `New website message – ${data.Name}`,
    _template: 'table',
    _captcha: 'false',
    'Form': type === 'booking' ? 'Booking form' : 'Contact form',
    ...data,
    'Submitted at': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  };
  if (data.Email) payload._replyto = data.Email;
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.notifyEmail)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: site.domain, Referer: site.domain + '/' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || String(out.success) !== 'true') console.error('Email not sent:', res.status, out.message || '');
    return out;
  } catch (err) {
    console.error('Email error:', err.message);
    return { success: false, message: err.message };
  }
};

const handleForm = (type) => async (req, res) => {
  const body = req.body || {};
  const base = { description: '', data: body, type, noindex: true };
  // Honeypot: real visitors never fill the hidden "website" field
  if (body.website) return res.render('thanks', { ...base, title: `Thank You - ${N}`, ok: true });
  if (!body.name || !body.phone) return res.status(400).render('thanks', { ...base, title: `Missing details - ${N}`, ok: false });

  const data = {};
  for (const [key, label] of Object.entries(FIELDS[type])) {
    const v = String(body[key] || '').trim().slice(0, 1000);
    if (v) data[label] = v;
  }
  saveSubmission(type, data);
  await emailSubmission(type, data);
  res.render('thanks', { ...base, title: `Thank You - ${N}`, ok: true });
};
app.post('/contact-us/', handleForm('contact'));

// ---------- SEO ----------
// Bump this date whenever page content changes, so search engines see a truthful lastmod.
const CONTENT_UPDATED = '2026-12-11';
const sitemapUrls = () => [
  ['/', '1.0'], ['/services/', '0.9'], ['/pricing/', '0.8'], ['/location/', '0.8'], ['/spa-offers/', '0.7'], ['/about-us/', '0.6'],
  ['/gallery/', '0.5'], ['/contact-us/', '0.7'], ['/blog/', '0.6'],
  ...services.all.map((s) => [`/services/${s.slug}/`, s.menu ? '0.8' : '0.7', null, [s.img]]),
  ...locations.map((l) => [`/location/${l.slug}/`, '0.8', null, [l.img]]),
  ...posts.map((p) => [`/${p.slug}/`, '0.5', p.date, [p.img]]),
];
const xmlEsc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\n\n# Plain-text summary for AI assistants: ${site.domain}/llms.txt\nSitemap: ${site.domain}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemapUrls().map(([u, pr, d, imgs]) => {
    // home & gallery list every service photo
    const list = imgs || (u === '/' ? [...heroImages, ...services.all.map((x) => x.img)] : u === '/gallery/' || u === '/services/' ? services.all.map((x) => x.img) : []);
    const imgXml = list.filter(Boolean).map((im) => `<image:image><image:loc>${site.domain}${im.src}</image:loc></image:image>`).join('');
    return `  <url><loc>${site.domain}${u}</loc><lastmod>${d || CONTENT_UPDATED}</lastmod><priority>${pr}</priority>${imgXml}</url>`;
  }).join('\n')}\n</urlset>`);
});

// IndexNow (Bing, Yandex, Seznam, Naver): key file proves we own the domain.
// After a deploy run `npm run indexnow` to tell these engines which pages changed.
app.get(`/${site.indexNowKey}.txt`, (req, res) => res.type('text/plain').send(site.indexNowKey));

// llms.txt – short factual summary for AI assistants / answer engines
app.get('/llms.txt', (req, res) => {
  const line = (u, t) => `- [${t}](${site.domain}${u})`;
  res.type('text/plain; charset=utf-8').send([
    `# ${site.name}`,
    '',
    `> ${site.name} is a full body spa and massage centre near Marol Naka Metro Station, Andheri East, Mumbai. Open ${site.hours}. Phone / WhatsApp ${site.phone}. Massages from ₹${site.startingPrice}.`,
    '',
    'This file lists the pages that answer common questions about the spa. Prices, timings and directions on the linked pages are the current official information.',
    '',
    '## Key pages',
    line('/', 'Home'), line('/pricing/', 'Massage price list'), line('/spa-offers/', 'Current offers'),
    line('/contact-us/', 'Contact, address and map'),
    '',
    '## Massage services',
    ...services.all.map((s) => `- [${s.name}](${site.domain}/services/${s.slug}/): ${s.price == null ? 'Price on request' : '₹' + s.price}, ${s.duration}. ${s.short}`),
    '',
    '## Locations served',
    ...locations.map((l) => `- [${l.name}](${site.domain}/location/${l.slug}/): ${l.distance}.`),
    '',
    '## Guides',
    ...posts.map((p) => line(`/${p.slug}/`, p.title)),
    '',
  ].join('\n'));
});
app.locals.sitemapUrls = sitemapUrls;

// ---------- Blog posts live at root (/post-slug/) ----------
app.get('/:slug/', (req, res, next) => {
  const post = posts.find((p) => p.slug === req.params.slug);
  if (!post) return next();
  res.render('post', { title: post.seoTitle, description: post.metaDesc, post, posts, ogType: 'article', ogImage: post.img, seoContent: SEO.post(post), pageFaqs: FAQ.build([], ['blog', 'services', 'general']), faqTitle: 'Related Questions' });
});

app.use((req, res) => res.status(404).render('404', { title: `Page Not Found - ${N}`, description: `Sorry, this page could not be found on ${N}.`, noindex: true }));

app.listen(PORT, () => console.log(`${site.name} running at http://localhost:${PORT}`));
