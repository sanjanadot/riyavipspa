// SEO content shown above the FAQ on every page.
// Shape: { heading, blocks: [{ h3?, p?: [html...], list?: [html...] }] }
// Text is written for people first; every fact matches config/site.js and
// data/*.js. Page-specific pages (services, locations, posts) are built from
// their own data so no two pages read the same.
const site = require('../config/site');
const services = require('../data/services');
const locations = require('../data/locations');

const N = site.name;
const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
const svc = (slug) => services.all.find((s) => s.slug === slug);
const link = (slug) => { const s = svc(slug); return s ? `<a href="/services/${s.slug}/">${s.name.toLowerCase()}</a>` : ''; };
const locLink = (l) => `<a href="/location/${l.slug}/">${l.area}</a>`;
const byGroup = (g) => locations.filter((l) => l.group === g);

// ---------- Home: Mumbai ----------
const home = () => ({
  heading: 'Full Body Spa Center in Mumbai – Your Guide to Riya VIP SPA',
  blocks: [
    { p: [
      `Looking for a full body spa center in Mumbai that is easy to reach, clean and honest about prices? <strong>${N}</strong> is a full body massage and spa center at Marol Naka Metro in Andheri East – right in the middle of Mumbai's suburbs, close to the airport and connected to both the Western and Central lines by metro.`,
      `We offer ${services.all.length} massage therapies – from a relaxing ${link('swedish-massage')} and a firm ${link('deep-tissue-massage')} to ${link('thai-massage')}, ${link('hot-stone-massage')} and ${link('couple-massage-in-mumbai')}. Every session takes place in a private, hygienic room with fresh linen, and prices start at ${inr(site.startingPrice)} for a full body massage.`,
    ] },
    { h3: 'Easy to reach from anywhere in Mumbai', p: [
      `Marol Naka is one of the best-connected stations in the city. <strong>Metro Line 1</strong> links it to Andheri and Ghatkopar, so guests from the Western line (${byGroup('western').slice(0, 6).map(locLink).join(', ')}) and the Central line can reach us with one change. <strong>Metro Line 3 (Aqua Line)</strong> runs directly from South Mumbai – ${byGroup('south').slice(0, 5).map(locLink).join(', ')} – and from the airport's Terminal 2.`,
      `See the <a href="/location/">full list of route guides</a> for ${locations.length} areas and stations across Mumbai, from Churchgate to Virar.`,
    ] },
    { h3: 'Massage prices in Mumbai at a glance', list: [
      `Head, foot massage and foot reflexology – ${inr(1200)}`,
      `Full body and Swedish massage – from ${inr(1500)}`,
      `Thai, oil and Balinese massage – ${inr(2000)}`,
      `Deep tissue, aroma oil, Shiatsu, trigger point and hot stone – ${inr(2500)}`,
      `Couple massage and four hand massage – ${inr(4000)}`,
    ] },
    { h3: 'Why Mumbai guests choose us', p: [
      `Long commutes, desk jobs and humid weather take a toll. Our trained therapists adjust pressure to how you feel that day, explain each step on your first visit and never rush a session. We are open every day from 10 AM to 10 PM, so you can book before work, after office hours or on the weekend. Call or WhatsApp <a href="tel:${site.phoneLink}">${site.phone}</a> or <a href="/booking/">book online</a>.`,
    ] },
  ],
});

// ---------- Main pages ----------
const pages = {
  services: () => ({
    heading: 'Choosing the Right Massage Therapy in Mumbai',
    blocks: [
      { p: [`Every guest arrives with different needs. Some want to switch off completely; others carry a stiff neck from hours at a laptop or sore legs from a long commute. Our ${services.all.length} therapies are grouped below so you can pick the right one quickly.`] },
      { h3: 'For relaxation and stress relief', p: [`Choose ${link('swedish-massage')}, ${link('aroma-oil-massage')} or ${link('balinese-massage')}. Light to medium pressure, warm oil and long flowing strokes help your nervous system settle and improve sleep.`] },
      { h3: 'For pain, knots and stiffness', p: [`${link('deep-tissue-massage')}, ${link('trigger-point-massage')} and ${link('shiatsu-massage')} use slower, firmer pressure on problem areas such as the lower back, neck and shoulders.`] },
      { h3: 'For flexibility and energy', p: [`${link('thai-massage')} combines acupressure with assisted stretching – ideal if you sit for long hours. ${link('hot-stone-massage')} uses heated stones to relax muscles quickly.`] },
      { h3: 'Short sessions and add-ons', p: [`Short on time? A 30-minute ${link('head-massage')} or 45-minute ${link('foot-reflexology')} fits into a lunch break. Celebrating? Try a ${link('couple-massage-in-mumbai')} or a ${link('four-hand-massage')}.`] },
    ],
  }),
  pricing: () => ({
    heading: 'Understanding Spa and Massage Prices in Mumbai',
    blocks: [
      { p: [
        `Massage prices across Mumbai vary widely – from at-home services to five-star hotel spas. At ${N} our aim is simple: professional therapy in a clean, private room at a fair price, with every rate published here so there are no surprises at the counter.`,
        `Prices depend on two things: the <strong>technique</strong> (specialist therapies such as deep tissue or hot stone need more training and time) and the <strong>length</strong> of the session. Our full price guide is also explained in the article <a href="/massage-price-in-andheri-east/">Massage Price in Andheri East</a>.`,
      ] },
      { h3: 'How to get the best value', list: [
        'Book on weekdays and ask about current deals on our <a href="/spa-offers/">Spa Offers</a> page.',
        'Choose a 30–45 minute head or foot treatment when you only need a quick reset.',
        'Book a couple massage instead of two separate sessions when visiting with your partner.',
        'Tell us your goal – we will suggest the therapy that gives you the most benefit for the price.',
      ] },
    ],
  }),
  location: () => ({
    heading: 'Finding a Full Body Spa Center Near You in Mumbai',
    blocks: [
      { p: [`${N} is one spa, at Marol Naka Metro in Andheri East. We do not have branches – instead, the pages below show the quickest route to us from ${locations.length} neighbourhoods and stations across Mumbai, so you can plan your visit with confidence.`] },
      { h3: 'Near Andheri East', p: [`Guests from ${byGroup('nearby').map(locLink).join(', ')} are only a few minutes away by metro or auto.`] },
      { h3: 'Western line suburbs', p: [`From ${byGroup('western').map(locLink).join(', ')}, take the Western line to Andheri and Metro Line 1 to Marol Naka, or use Metro 2A and Metro 7.`] },
      { h3: 'South Mumbai', p: [`From ${byGroup('south').map(locLink).join(', ')}, Metro Line 3 (Aqua Line) runs straight to Marol Naka.`] },
      { h3: 'Mira Road to Virar', p: [`From ${byGroup('north').map(locLink).join(', ')}, take the Western line to Andheri (changing at Borivali if needed) and Metro Line 1 for 4 stops.`] },
    ],
  }),
  offers: () => ({
    heading: 'How to Save on Massage and Spa in Mumbai',
    blocks: [
      { p: [
        `A regular massage is one of the best things you can do for your body, and it should be affordable. Our offers are designed for the times when the spa is quieter – mainly weekdays – so you get the same trained therapists and private rooms for less.`,
        `To claim an offer, simply mention it when you call or WhatsApp <a href="tel:${site.phoneLink}">${site.phone}</a>. We confirm the final price before your session begins – there are no hidden charges.`,
      ] },
      { h3: 'Popular choices with our offers', list: [
        `${link('couple-massage-in-mumbai')} – the weekday couple deal is a favourite for anniversaries and birthdays.`,
        `${link('full-body-massage')} – our best-value full body session.`,
        `${link('swedish-massage')} – perfect for first-time guests.`,
      ] },
    ],
  }),
  about: () => ({
    heading: `What Makes ${N} Different`,
    blocks: [
      { p: [
        `${N} was set up to offer something that can be hard to find in a busy city: a calm, clean, professional massage at an honest price. We are located at Marol Naka Metro in Andheri East, which makes us easy to reach from across Mumbai and from the airport.`,
        `Our therapists are trained in a wide range of techniques – Swedish, deep tissue, Thai, hot stone, Balinese, Shiatsu and more – and every session starts with a short conversation about your health, any injuries and the pressure you prefer.`,
      ] },
      { h3: 'Our promises to every guest', list: [
        'Private rooms that are sanitised, with fresh linen for every guest.',
        'Published prices, with no surprises at the counter.',
        'Respect for your privacy and comfort – you are properly draped at all times.',
        'Open every day, 10 AM to 10 PM, with easy booking by phone, WhatsApp or online.',
      ] },
    ],
  }),
  gallery: () => ({
    heading: 'A Visual Guide to Our Massage Therapies',
    blocks: [
      { p: [
        `The photos above give you a feel for each therapy we offer – from the long flowing strokes of a Swedish massage to the warm stones of a hot stone session. They are representative images; the best way to see our rooms is to visit us at Marol Naka Metro, Andheri East.`,
        `Tap any photo to see that therapy's price, duration, benefits and FAQs. If you are unsure which to choose, read our guide on <a href="/riya-vip-spa-best-spa-and-massage-near-me/">how to choose the right massage</a> or simply ask our team.`,
      ] },
    ],
  }),
  contact: () => ({
    heading: 'Visiting Our Spa at Marol Naka Metro, Mumbai',
    blocks: [
      { p: [
        `${N} is at ${site.address}. ${site.landmark}. We are open every day from 10 AM to 10 PM.`,
        `The fastest way to reach us is by metro: <strong>Metro Line 1</strong> (Versova–Andheri–Ghatkopar) and <strong>Metro Line 3</strong> (Aqua Line, Cuffe Parade–Aarey) both stop at Marol Naka. If you are coming by car or cab, call us and we will guide you to the parking.`,
      ] },
      { h3: 'Ways to reach our team', list: [
        `Phone or WhatsApp: <a href="tel:${site.phoneLink}">${site.phone}</a>`,
        `Email: <a href="mailto:${site.email}">${site.email}</a>`,
        'Online: the contact form above or the <a href="/booking/">booking form</a>',
        'Directions from your area: see our <a href="/location/">location guides</a>',
      ] },
    ],
  }),
  booking: () => ({
    heading: 'How Booking a Massage at Our Mumbai Spa Works',
    blocks: [
      { p: [
        'Booking takes less than a minute. Choose your therapy, preferred date and time and the number of guests in the form above. Our team will then call or WhatsApp you to confirm the slot – your booking is final only once we confirm it.',
        `Need a slot today? Calling or messaging <a href="tel:${site.phoneLink}">${site.phone}</a> is quickest. Evenings and weekends fill up first, so book a day or two ahead if you can.`,
      ] },
      { h3: 'Before you arrive', list: [
        'Arrive about 10 minutes early so you can relax before your session.',
        'Avoid a heavy meal just before your massage.',
        'Tell us about any injuries, allergies, pregnancy or health conditions.',
        'Plans changed? Call or message us to reschedule.',
      ] },
    ],
  }),
  blog: () => ({
    heading: 'Massage and Wellness Advice for Busy Mumbaikars',
    blocks: [
      { p: [
        'Our blog answers the questions guests ask us most – which massage suits you, what a visit looks like, how much a massage costs and how to care for your body between sessions. Every article is written to be practical, honest and easy to follow.',
        `New to massage? Start with <a href="/riya-vip-spa-the-best-spa-in-mumbai/">what to expect on your first spa visit</a> and <a href="/riya-vip-spa-best-spa-and-massage-near-me/">how to choose the right massage</a>. Flying soon? Read our guide to a <a href="/spa-near-mumbai-airport-massage-for-travellers/">spa near Mumbai Airport</a>.`,
      ] },
    ],
  }),
};

// ---------- Service pages ----------
const related = { 'swedish-massage': ['aroma-oil-massage', 'full-body-massage'], 'deep-tissue-massage': ['trigger-point-massage', 'shiatsu-massage'], 'thai-massage': ['shiatsu-massage', 'deep-tissue-massage'], 'hot-stone-massage': ['balinese-massage', 'swedish-massage'], 'head-massage': ['foot-massage', 'foot-reflexology'], 'foot-massage': ['foot-reflexology', 'head-massage'], 'couple-massage-in-mumbai': ['four-hand-massage', 'balinese-massage'], 'full-body-massage': ['swedish-massage', 'oil-massage'], 'aroma-oil-massage': ['swedish-massage', 'balinese-massage'], 'foot-reflexology': ['foot-massage', 'head-massage'], 'shiatsu-massage': ['thai-massage', 'trigger-point-massage'], 'trigger-point-massage': ['deep-tissue-massage', 'shiatsu-massage'], 'oil-massage': ['full-body-massage', 'aroma-oil-massage'], 'balinese-massage': ['aroma-oil-massage', 'hot-stone-massage'], 'four-hand-massage': ['couple-massage-in-mumbai', 'balinese-massage'] };

const service = (s) => ({
  heading: `${s.name} in Mumbai – What to Expect at ${N}`,
  blocks: [
    { p: [
      `${s.intro} At ${N}, ${s.name.toLowerCase()} is ${inr(s.price)} for ${s.duration}, in a private room near Marol Naka Metro, Andheri East – easy to reach from anywhere in Mumbai.`,
    ] },
    { h3: `Your ${s.name.toLowerCase()} step by step`, list: [
      'A short consultation about your health, any injuries and the pressure you prefer.',
      'Time to change in private; you stay properly draped throughout the session.',
      `${s.duration} of ${s.name.toLowerCase()}, with your therapist checking in on pressure.`,
      'A few quiet minutes to rest and drink water before you head back into the city.',
    ] },
    { h3: `Who should book ${s.name.toLowerCase()}?`, p: [
      `${s.name} is especially popular with ${s.whoBenefits.slice(0, 3).map((w) => w.charAt(0).toLowerCase() + w.slice(1)).join(', ')}. The main benefits our guests notice are ${s.benefits.slice(0, 3).map((b) => b.toLowerCase()).join(', ')}.`,
    ] },
    { h3: 'You may also like', p: [
      `If you enjoy ${s.name.toLowerCase()}, try ${(related[s.slug] || []).map(link).join(' or ')} next time. See all prices on our <a href="/pricing/">price list</a>.`,
    ] },
  ],
});

// ---------- Location pages ----------
const location = (l) => {
  const where = l.area === 'Marol' ? 'in Marol' : `near ${l.area}`;
  const pop = (l.popular || []).map(svc).filter(Boolean);
  const groupText = {
    nearby: `${l.area} is one of the closest areas to our spa, so many guests drop in after work or on the weekend.`,
    western: `${l.area} is on Mumbai's Western line, and the trip to Marol Naka is straightforward by train and metro.`,
    south: `${l.area} is in South Mumbai, and Metro Line 3 (Aqua Line) has made the journey to Andheri East far simpler than before.`,
    north: `${l.area} is beyond Dahisar on the Western line, so most guests plan a longer session to make the trip worthwhile.`,
  }[l.group];
  return {
    heading: `Full Body Spa Center ${where.charAt(0).toUpperCase() + where.slice(1)} – Plan Your Visit`,
    blocks: [
      { p: [
        `${groupText} ${N} is a full body spa center at Marol Naka Metro, Andheri East, welcoming guests from ${l.landmarks.join(', ')} and the rest of ${l.area}.`,
        `${l.directions[0]}`,
      ] },
      { h3: `Massages guests from ${l.area} book most`, list: pop.map((s) => `<a href="/services/${s.slug}/">${s.name}</a> – ${inr(s.price)} for ${s.duration}`) },
      { h3: `Tips for guests coming from ${l.area}`, list: [
        'Book ahead on WhatsApp so your room is ready when you arrive.',
        l.group === 'nearby' ? 'Weekday evenings after 7 PM are popular – book early in the day.' : 'Late mornings and weekends avoid the worst of the train and metro rush.',
        'Arrive about 10 minutes early to relax before your session.',
        `Call <a href="tel:${site.phoneLink}">${site.phone}</a> when you reach Marol Naka and we will guide you to the door.`,
      ] },
    ],
  };
};

// ---------- Blog posts ----------
const post = (p) => ({
  heading: `Book a Massage at ${N}, Mumbai`,
  blocks: [
    { p: [
      `Found this guide useful? ${N} is a full body spa center at Marol Naka Metro, Andheri East, open every day from 10 AM to 10 PM. Our trained therapists offer ${services.all.length} therapies, from ${link('swedish-massage')} and ${link('deep-tissue-massage')} to ${link('hot-stone-massage')} and ${link('couple-massage-in-mumbai')}, with prices from ${inr(1200)}.`,
      `Call or WhatsApp <a href="tel:${site.phoneLink}">${site.phone}</a>, see the <a href="/pricing/">full price list</a>, or <a href="/booking/">book online</a>. Coming from elsewhere in Mumbai? Our <a href="/location/">route guides</a> show the quickest way to reach us.`,
    ] },
  ],
});

module.exports = { home, pages, service, location, post };
