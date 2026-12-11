// Submit every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver share submissions).
// Run after a deploy:  npm run indexnow
const site = require('../config/site');

(async () => {
  const xml = await (await fetch(`${site.domain}/sitemap.xml`)).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!urlList.length) throw new Error('No URLs found in sitemap');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(site.domain).host,
      key: site.indexNowKey,
      keyLocation: `${site.domain}/${site.indexNowKey}.txt`,
      urlList,
    }),
  });
  console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
  if (res.status >= 400) console.log(await res.text());
})().catch((e) => { console.error(e.message); process.exit(1); });
