// Builds the image record (file names, alt text, source URL) for every
// service, location and blog post. Used by server.js and scripts/fetch-images.js.
const { services: svcImages, locationPool, CROPS, hero } = require('../data/images');

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// One record → two WebP sizes (1200×900 for pages / social, 600×450 for cards)
const record = (dir, base, id, crop, alt) => ({
  src: `/images/${dir}/${base}.webp`,
  src600: `/images/${dir}/${base}-600.webp`,
  width: 1200, height: 900,
  alt,
  source: `https://images.unsplash.com/${id}`,
  url: (w, h) => `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&fm=webp&q=72${crop || ''}`,
});

const serviceImage = (s) => {
  const img = svcImages[s.slug];
  if (!img) return null;
  const base = `${s.slug.replace(/-in-mumbai$/, '')}-andheri-east`;
  return record('services', base, img.id, '', `${img.alt} – ${s.name} in Andheri East, Mumbai`);
};

const locationImage = (l, i) => {
  const p = locationPool[i % locationPool.length];
  const where = l.area === 'Marol' ? 'in Marol' : `near ${l.area}`;
  const crop = CROPS[Math.floor(i / locationPool.length) % CROPS.length];
  return record('locations', `full-body-spa-center-${slugify(where)}`, p.id, crop, `${p.alt} – full body spa center ${where}, Mumbai`);
};

const postImage = (post, i) => {
  // pool photos 7–13 with the 3rd crop are not used by any location page
  const p = locationPool[(7 + i) % locationPool.length];
  return record('blog', post.slug, p.id, CROPS[2], `${p.alt} – ${post.title}`);
};

// Hero slides: 1920×1080 and 960×540
const heroImages = hero.map((h) => ({
  src: `/images/hero/${h.file}.webp`, src960: `/images/hero/${h.file}-960.webp`, alt: h.alt,
  source: `https://images.unsplash.com/${h.id}`,
  url: (w, hgt) => `https://images.unsplash.com/${h.id}?w=${w}&h=${hgt}&fit=crop&fm=webp&q=70`,
}));

module.exports = { serviceImage, locationImage, postImage, heroImages };
