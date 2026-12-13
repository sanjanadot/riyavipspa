// Download every site photo from the Unsplash CDN as WebP (1200×900 + 600×450).
// Existing files are skipped – delete a file (or drop in your own photo with the
// same name) to replace it.   Run:  npm run images
const fs = require('fs');
const path = require('path');
const services = require('../data/services');
const locations = require('../data/locations');
const { posts } = require('../data/content');
const { serviceImage, locationImage, postImage } = require('../lib/images');

const recs = [
  ...services.all.map(serviceImage).filter(Boolean),
  ...locations.map(locationImage),
  ...[...posts].sort((a, b) => b.date.localeCompare(a.date)).map(postImage),
];

(async () => {
  let got = 0, skipped = 0;
  for (const r of recs) {
    for (const [file, w, h] of [[r.src, 1200, 900], [r.src600, 600, 450]]) {
      const out = path.join(__dirname, '..', 'public', file);
      if (fs.existsSync(out)) { skipped++; continue; }
      fs.mkdirSync(path.dirname(out), { recursive: true });
      const res = await fetch(r.url(w, h));
      const type = res.headers.get('content-type') || '';
      if (!res.ok || !type.startsWith('image/')) throw new Error(`${res.status} ${type} for ${file}`);
      fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
      got++;
    }
  }
  console.log(`Images: ${got} downloaded, ${skipped} already present, ${recs.length} photos in total.`);
})().catch((e) => { console.error(e.message); process.exit(1); });
