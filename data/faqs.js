// FAQ bank + builder. Every page shows at least 12 FAQs:
// its own page-specific questions first, then relevant questions from this bank.
// Answers use only facts that are true for the spa (prices, timings, location,
// booking). If a fact changes, update it here once.
const site = require('../config/site');
const services = require('./services');

const P = site.phone;
const price = (slug) => (services.all.find((s) => s.slug === slug) || {}).price;

// `tags` decide which pages a question suits; `skipIf` drops it when the page
// already has a question on the same topic.
const bank = [
  { tags: ['general', 'about'], q: 'What is a full body spa?', a: 'A full body spa is a complete relaxation treatment that usually includes a head-to-toe massage with warm oil, and can be combined with specialised therapies like Thai, deep tissue or hot stone massage.' },
  { tags: ['general', 'blog'], q: 'What are the benefits of a full body massage?', a: 'Regular massage relieves stress, eases muscle pain, improves circulation and sleep, lifts your mood and helps your body recover from long work hours or workouts.' },
  { tags: ['general', 'price', 'services'], skipIf: /cost|price/i, q: `How much does a full body spa cost at ${site.name}?`, a: `Our full body massage starts from ₹${site.startingPrice}. Quick head and foot massages are ₹1200, specialist therapies are ₹2000–₹2500 and couple massage is ₹4000. See the Pricing page for every therapy.` },
  { tags: ['general', 'services', 'price'], skipIf: /how long/i, q: 'How long does a session last?', a: 'Most sessions are 45 to 75 minutes. Head massage is 30 minutes and foot treatments are 45 minutes.' },
  { tags: ['general', 'booking', 'blog'], q: 'Do I need to prepare anything before my massage?', a: 'Arrive about 10 minutes early, avoid a heavy meal just before your session and tell your therapist about any injuries, allergies or health conditions.' },
  { tags: ['general', 'booking'], q: 'What should I wear?', a: 'Wear anything comfortable. We provide disposable undergarments, towels and a robe, and your therapist keeps you properly draped for privacy throughout.' },
  { tags: ['general', 'about', 'services'], q: 'Are your therapists trained?', a: 'Yes. All our therapists are professionally trained and experienced in a wide range of massage techniques.' },
  { tags: ['general', 'booking'], skipIf: /walk|appointment|without a booking|book ahead/i, q: 'Do I need an appointment?', a: `Walk-ins are welcome, but we recommend calling or messaging on WhatsApp at ${P} to reserve your preferred time slot, especially for evenings and weekends.` },
  { tags: ['general', 'contact', 'location', 'about'], skipIf: /where are you|located/i, q: 'Where is the spa located?', a: `We are near Marol Naka Metro Station, Andheri East, Mumbai – ${site.landmark}.` },
  { tags: ['general', 'contact', 'booking', 'location'], skipIf: /timing|open|hours/i, q: 'What are your timings?', a: 'We are open all 7 days, from 10:00 AM to 10:00 PM. The last session starts at 9:00 PM.' },
  { tags: ['general', 'booking', 'contact'], skipIf: /how (do|can) i book|book online/i, q: 'How do I book a massage?', a: `Call or WhatsApp ${P}, or message us on Telegram. We confirm your slot on call, WhatsApp or Telegram.` },
  { tags: ['location', 'contact'], skipIf: /metro|station/i, q: 'Which metro station is closest to the spa?', a: 'Marol Naka Metro Station, which is served by both Metro Line 1 (Blue Line, Versova–Ghatkopar) and Metro Line 3 (Aqua Line).' },
  { tags: ['location', 'contact'], skipIf: /parking/i, q: 'Is parking available?', a: 'Yes, parking is available near the spa. Call us when you arrive and we will guide you.' },
  { tags: ['general', 'booking', 'offers'], skipIf: /weekend|sunday|holiday/i, q: 'Are you open on Sundays and holidays?', a: 'Yes. We are open every day of the week, including Saturdays, Sundays and most holidays. Call ahead on festival days to confirm.' },
  { tags: ['services', 'blog'], q: 'How often should I get a massage?', a: 'For general relaxation, every two to four weeks works well. If you are working on a specific problem such as back or neck pain, your therapist may suggest shorter gaps for a few sessions.' },
  { tags: ['services', 'blog'], skipIf: /back pain|neck|shoulder/i, q: 'Which massage is best for back pain?', a: `Deep tissue massage (₹${price('deep-tissue-massage')}) and trigger point massage (₹${price('trigger-point-massage')}) work on stubborn knots in the back, neck and shoulders. Tell your therapist where it hurts so they can focus there.` },
  { tags: ['services', 'blog', 'general'], skipIf: /first.time|first visit|new to/i, q: 'Which massage is best for a first-time visitor?', a: `Swedish massage (₹${price('swedish-massage')}, 60 min) is the best place to start – light to medium pressure, warm oil and long relaxing strokes.` },
  { tags: ['services', 'booking'], skipIf: /pressure/i, q: 'Can I choose how firm the pressure is?', a: 'Yes. Your therapist will check the pressure with you during the session – just say if you want it firmer or lighter.' },
  { tags: ['services', 'price', 'offers'], skipIf: /couple/i, q: 'Do you offer couple massage?', a: `Yes. Our couple massage is ₹${price('couple-massage-in-mumbai')} for 60 minutes, with two therapists working side by side in a shared private room.` },
  { tags: ['about', 'gallery', 'general'], q: 'Is the spa clean and hygienic?', a: 'Yes. Rooms are sanitised and fresh linen is used for every guest.' },
  { tags: ['about', 'gallery'], q: 'Are the massage rooms private?', a: 'Yes. Every massage takes place in a private room, and couple massages are done in a shared private room for two.' },
  { tags: ['booking', 'offers', 'contact'], q: 'Can I reschedule my booking?', a: `Yes. Plans change – just call or WhatsApp us at ${P} and we will move your slot.` },
  { tags: ['price', 'offers'], q: 'Are there any hidden charges?', a: 'No. The price on our Pricing page is the price you pay for the therapy.' },
  { tags: ['offers', 'price'], skipIf: /offer|discount/i, q: 'Do you have any offers right now?', a: 'Yes. See our Spa Offers page for current deals, such as the weekday discount on couple massage. Mention the offer when you call or WhatsApp to book.' },
  { tags: ['general', 'blog', 'services'], q: 'Can I get a massage if I am pregnant or have a medical condition?', a: 'Please check with your doctor first and tell us when you book. If you have a health condition, injury or are pregnant, let your therapist know before the session starts.' },
  { tags: ['blog', 'services', 'booking'], q: 'What should I do after a massage?', a: 'Drink plenty of water, rest for a few minutes before heading out and avoid heavy exercise straight after a deep tissue session.' },
  { tags: ['booking', 'offers'], skipIf: /group|friends|guests/i, q: 'Can I book for a group of friends?', a: 'Yes. Call or message us on WhatsApp or Telegram with the number of guests and your preferred time, and we will plan the slots.' },
  { tags: ['services', 'booking'], skipIf: /add-on|combined/i, q: 'Can I add a head or foot massage to my session?', a: 'Yes. Ask for a head massage or foot reflexology add-on when you book.' },
  { tags: ['location'], skipIf: /airport/i, q: 'How far is the spa from Mumbai Airport?', a: 'Marol Naka is one stop from Terminal 2 on Metro Line 3 (Aqua Line), so the spa is very close to the airport.' },
  { tags: ['contact'], q: `How can I contact ${site.name}?`, a: `Call or WhatsApp ${P}, email ${site.email}, or send a message using the form on our Contact page.` },
  { tags: ['general', 'booking'], q: 'Can I tell the therapist if something is uncomfortable?', a: 'Always. The session is about you – if anything feels too firm, too light or uncomfortable, just say so and the therapist will adjust.' },
  { tags: ['general', 'services'], skipIf: /which massage/i, q: 'Which massage should I choose?', a: 'Choose Swedish for relaxation, deep tissue for knots and pain, Thai for flexibility and energy, and hot stone for deep warmth. Not sure? Tell us how you feel and we will suggest one.' },
];

const norm = (q) => q.toLowerCase().replace(/[^a-z0-9 ]/g, '');

// Page-specific questions first, then bank questions matching `tags`, then
// general ones, until at least `min` are listed.
function build(primary = [], tags = ['general'], min = 12) {
  const out = [...primary];
  const seen = new Set(out.map((f) => norm(f.q)));
  const add = (f) => {
    if (out.length >= min && primary.length < min) return;
    if (seen.has(norm(f.q))) return;
    if (f.skipIf && primary.some((p) => f.skipIf.test(p.q))) return;
    out.push({ q: f.q, a: f.a }); seen.add(norm(f.q));
  };
  for (const t of tags) bank.filter((f) => f.tags.includes(t)).forEach(add);
  bank.forEach(add);
  return out.slice(0, Math.max(min, primary.length));
}

// Service-page questions built from that service's own data
function forService(s) {
  const benefits = (s.benefits || []).slice(0, 4).map((b) => b.toLowerCase()).join(', ');
  return build([
    { q: `What is ${s.name}?`, a: s.what || s.short },
    { q: `How long is a ${s.name} session?`, a: `A standard ${s.name} session at ${site.name} is ${s.duration}.` },
    { q: `What is the price of ${s.name} in Andheri East?`, a: s.price == null ? `${s.name} availability and pricing are confirmed on request at ${site.name}, near Marol Naka Metro. Contact us for details.` : `${s.name} costs ₹${s.price} for ${s.duration} at ${site.name}, near Marol Naka Metro. See our Pricing page for all therapies.` },
    ...(benefits ? [{ q: `What are the benefits of ${s.name}?`, a: `Guests book ${s.name} for ${benefits}.` }] : []),
    { q: `Is ${s.name} good for first-timers?`, a: s.slug === 'swedish-massage' || s.slug === 'full-body-massage' ? `Yes – ${s.name} is one of the best choices for a first visit, with comfortable pressure you can adjust.` : `Yes. Tell your therapist it is your first time and they will adjust the pressure and explain each step of the ${s.name}.` },
    { q: `How do I book ${s.name}?`, a: `Call or WhatsApp ${P}, or message us on Telegram and mention ${s.name}. We are open every day from 10 AM to 10 PM.` },
  ], ['services', 'booking', 'general']);
}

module.exports = { bank, build, forService };
