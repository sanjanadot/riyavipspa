# Riya VIP SPA – Local SEO Review & 15-Day Action Plan

**Status:** on-site work completed and deployed 2026-12-11 · off-site work waiting on the owner
**Site:** https://riyavipspa.com (Node/Express on Vercel, repo `sanjanadot/riyavipspa`)
**Business:** full body spa / massage centre near Marol Naka Metro, Andheri East, Mumbai

---

## 1. The honest picture

- **Nobody can guarantee page-1 rankings, and 15 days is very short for a brand-new domain.** Google
  has to crawl, index and start trusting the site first. Typical timelines for a new local business:
  - **Days 1–7:** pages get indexed after the sitemap is submitted. The site ranks for its own name
    ("Riya VIP SPA").
  - **Weeks 2–6:** long-tail searches start appearing, e.g. "spa near Marol Naka Metro",
    "massage price Andheri East", "spa near Mumbai airport T2".
  - **Months 2–6:** competitive head terms like "spa in Andheri East" and "body massage Andheri".
    These need a verified Google Business Profile with real reviews.
- **For "spa near me" style searches, Google shows the Map Pack (3 businesses on a map) above the
  websites.** The Map Pack is driven almost entirely by the **Google Business Profile**, not the
  website. That profile is the single most important task, and only the owner can do it.
- On 2026-12-11 a search for `riyavipspa.com` returned no result, so the site is **not indexed yet**.

## 2. Competitor research (searches run 2026-12-11)

| Who ranks today | What they do well | What we copy (honestly) |
|---|---|---|
| **Urban Company** (`urbancompany.com/mumbai-spa-at-home-<area>`) | A separate page for every micro-area (Marol, Chakala, Sakinaka, Powai …), prices visible, huge review count | Unique location pages with real directions and prices. We don't mass-produce thin pages. |
| **Tattva Spa** (`tattvaspa.com`, `locations.tattvaspa.com`) | A location page per hotel outlet, plus question-style blog posts ("best spa near Mumbai airport for travellers", "which spa in Andheri East…") | New guides: price guide, spa near the airport |
| **Fresha / magicpin / Justdial / yappe.in** (directories) | Listing pages with ratings, prices and hours | **List the spa on these directories** (citations, see §4) |
| Local spas near Marol Metro (Glamour Touch Spa, Lotus and Spa, Alines Beauty Care & Spa, O2 Spa) | Mainly win through Google Maps and directory listings | Win the Map Pack with a complete Google Business Profile and real reviews |

**Takeaway:** the organic results are dominated by big aggregators. A new independent spa wins
fastest through (1) the Map Pack, (2) long-tail and location-specific searches, and (3) being
listed *on* the aggregators.

## 3. Keyword → page map

| Keyword cluster | Target page |
|---|---|
| spa in Andheri East, body massage Andheri East, full body spa Andheri | `/` and `/location/near-andheri-spa/` |
| spa near Marol Naka Metro, spa in Marol | `/location/near-marol-spa/` |
| spa near Sakinaka / Saki Naka | `/location/near-sakinaka-spa/` |
| spa near Chakala, J.B. Nagar, MIDC | `/location/near-chakala-spa/` |
| spa near Ghatkopar | `/location/near-ghatkopar-spa/` |
| spa near Powai, Hiranandani | `/location/near-powai-spa/` |
| spa near Mumbai Airport, T2, layover massage | `/location/near-mumbai-airport-spa/` + guide post |
| massage price / rate Andheri East | `/pricing/` + `/massage-price-in-andheri-east/` |
| Swedish / Thai / deep tissue / couple massage Andheri | `/services/<slug>/` (15 pages) |
| spa offers / deals Andheri | `/spa-offers/` |

## 4. Work done on the website (this change)

- **Location pages rewritten**, each with unique content:
  - Real metro directions: Line 1 and Line 3 stop counts to Marol Naka.
  - Neighbourhood-specific intros and popular therapies.
  - Three local FAQs per page, with FAQPage schema.
  - Keyword-led titles and meta descriptions.
  - This removes the "same page with the area name swapped" pattern, which Google treats as
    doorway pages.
- **New page:** Spa Near Mumbai Airport (T2), `/location/near-mumbai-airport-spa/`.
- **New guides:**
  - Massage Price in Andheri East (2026), using real prices from the price list.
  - Spa Near Mumbai Airport for Travellers.
- **IndexNow:** key file at `/a7c293d3b296d0bfdf7b0e91f57640d4.txt`, plus `npm run indexnow`. This
  tells Bing, Yandex, Seznam and Naver about every URL immediately. Bing also feeds DuckDuckGo,
  Yahoo, Ecosia and ChatGPT search.
- **`/llms.txt`:** a factual summary (services, prices, locations, timings) for AI assistants.
- **Sitemap:**
  - Truthful `lastmod` dates. It used to show "today" on every request, which Google learns to
    ignore.
  - Location pages raised to priority 0.8.
- **Blog:** newest posts now appear first.
- **On-page audit:** 100/100, all 1,337 checks passed on 39 pages.

## 5. Off-site plan – owner actions (in priority order)

| # | Task | Who | When |
|---|---|---|---|
| 1 | **Search Console:** click *Verify* for riyavipspa.com, submit `sitemap.xml`, then use *URL Inspection → Request indexing* on the home page and the 7 location pages | Owner (sanjanadotsingh@gmail.com) | Day 1 |
| 2 | **Google Business Profile** (business.google.com):<br>• Name exactly "Riya VIP SPA". Category "Day spa", secondary "Massage spa" / "Massage therapist".<br>• **Full street address** (see §6), phone +91 85828 20888, website https://riyavipspa.com, hours 10 AM–10 PM daily.<br>• Add services with prices and 10+ real photos (outside, reception, rooms).<br>• Complete video/postcard verification. | Owner | Day 1–3 (verification can take days) |
| 3 | **Bing Webmaster Tools:** *Import from Google Search Console* (one click), then submit the sitemap | Owner | Day 2 |
| 4 | **Bing Places:** import the Google Business Profile | Owner | After step 2 |
| 5 | **Reviews:** ask every real customer for a Google review (QR code at reception, WhatsApp link after the visit). **Never buy or fake reviews.** Google removes them and can suspend the profile. Reply to every review. | Owner / staff | Ongoing, aim for 20+ in month 1 |
| 6 | **Citations:** list the spa with the **identical** name, address, phone and website on Justdial, Sulekha, magicpin, Fresha, yappe.in, Apple Maps (Business Connect), Facebook page and Instagram business. Send me the Facebook/Instagram links and I'll add them to the site. | Owner | Week 1–2 |
| 7 | **Weekly Google Business Profile posts:** offers and new photos | Owner | Weekly |
| 8 | After each website update, run `npm run indexnow` | Developer | Each deploy |

## 6. Risks that can hurt rankings – need the owner's input

1. **No exact street address.**
   - The site says only "Near Marol Metro Station, Andheri East". Google Business Profile, the
     structured data and every citation need **one exact address**: shop/building name, road,
     PIN 400059.
   - The map coordinates in the schema (19.1086, 72.8796) are approximate and must be corrected
     to the real spot.
2. **Unverified review and statistic claims.**
   - The home page shows "4.8/5 Google Reviews", "500+ Happy Clients" and testimonials, and the
     About page shows "5000+ Customers" and "25+ Therapists". These came from the design template.
   - If they aren't true for Riya VIP SPA, they mislead customers and can breach Google's and
     India's consumer-protection rules.
   - Replace them with real numbers or remove them.
3. **Placeholder logo and stock images.** Real photos of the spa build trust and help image search.

## 7. How we'll measure

- Search Console → Performance: impressions and clicks by query and page. Check on day 7, day 15
  and day 30.
- Google Business Profile → Performance: calls, direction requests, website clicks.
- Rankings in Google can only be checked once the site is indexed. **No ranking or traffic
  figures are claimed in this document.**

## 8. Rollback

All website changes are in one git commit on `main`. Reverting that commit restores the previous
location pages. IndexNow and llms.txt have no side effects if removed.
