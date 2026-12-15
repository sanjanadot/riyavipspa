// "Near X Spa" location pages (/location/<slug>/).
// Each page has its OWN directions, intro and FAQs so it is genuinely useful
// to someone in that neighbourhood (not a copy with the area name swapped).
// Metro facts: Line 1 (Blue, Versova–Ghatkopar) and Line 3 (Aqua) both stop at
// Marol Naka, our nearest station.

const make = (o) => {
  const popular = [...(o.popular || [])];
  if (!popular.includes('model-companionship-service')) popular.push('model-companionship-service');
  return {
    slug: `near-${o.area.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-spa`,
    name: `Near ${o.area} Spa`,
    ...o,
    popular,
  };
};

const nearby = [
  make({
    area: 'Andheri',
    distance: '4 metro stops from Andheri Station',
    landmarks: ['Andheri Station', 'Andheri-Kurla Road', 'Western Express Highway'],
    title: 'Spa in Andheri East, Mumbai – Full Body Massage',
    h1: 'Spa in Andheri East, Mumbai',
    metaDesc: 'Full body spa in Andheri East near Marol Naka Metro – Swedish, Thai, deep tissue and couple massage from ₹1500. Open 7 days, 10 AM–10 PM. Call 85828 20888.',
    intro: [
      'Riya VIP SPA is a full body spa in Andheri East, on the Andheri-Kurla Road side near Marol Naka Metro. If you work in Andheri, live near the station or are passing through on the Western Express Highway, we are an easy stop for a proper, unhurried massage.',
      'Most of our Andheri guests come in after office hours for a Swedish or deep tissue massage to undo a long day at the desk, or on weekends with a partner for a couple massage.',
    ],
    directions: [
      'By Metro Line 1 (Blue Line): board at Andheri and get off at Marol Naka – 4 stops (Western Express Highway, Chakala, Airport Road, Marol Naka).',
      'By road: take Andheri-Kurla Road towards Marol Naka. Autos and cabs from Andheri Station are easy to find.',
      'Call or WhatsApp us when you reach Marol Naka and we will guide you to the door.',
    ],
    popular: ['swedish-massage', 'deep-tissue-massage', 'couple-massage-in-mumbai', 'full-body-massage'],
    faqs: [
      { q: 'Is there a good spa in Andheri East near the metro?', a: 'Yes. Riya VIP SPA is near Marol Naka Metro Station in Andheri East, served by both Metro Line 1 and Metro Line 3, so it is easy to reach without a car.' },
      { q: 'How do I reach Riya VIP SPA from Andheri Station?', a: 'Take Metro Line 1 from Andheri to Marol Naka (4 stops), or take an auto along Andheri-Kurla Road towards Marol Naka. Call 85828 20888 when you arrive and we will guide you.' },
      { q: 'Can I get a massage after office hours in Andheri?', a: 'Yes. We are open every day from 10 AM to 10 PM, and our last session starts at 9 PM, so evening appointments after work are easy to book.' },
    ],
  }),
  make({
    area: 'Marol',
    distance: 'Near Marol Naka Metro Station',
    landmarks: ['Marol Naka', 'Marol Pipeline', 'Military Road', 'Marol Maroshi Road'],
    title: 'Spa Near Marol Naka Metro, Andheri East',
    h1: 'Spa Near Marol Naka Metro, Andheri East',
    metaDesc: 'Looking for a spa in Marol? Riya VIP SPA is near Marol Naka Metro, Andheri East – full body, Thai and deep tissue massage from ₹1500. Call 85828 20888.',
    intro: [
      'Marol is our home neighbourhood. Riya VIP SPA is near Marol Naka Metro Station, so guests from Marol Pipeline, Military Road, Marol Maroshi Road and Marol village can reach us in minutes.',
      'Because we are so close, many Marol residents book a quick 30-minute head or foot massage on a weekday evening and save the longer 60–75 minute therapies for the weekend.',
    ],
    directions: [
      'By Metro: get off at Marol Naka on Metro Line 1 (Blue Line) or Metro Line 3 (Aqua Line). We are a short walk from the station.',
      'From Marol Pipeline or Military Road: a short auto ride towards Marol Naka junction.',
      'Call or WhatsApp us at Marol Naka and we will share the exact walking route.',
    ],
    popular: ['full-body-massage', 'head-massage', 'foot-massage', 'thai-massage'],
    faqs: [
      { q: 'Which spa is closest to Marol Naka Metro Station?', a: 'Riya VIP SPA is near Marol Naka Metro Station in Andheri East, a short walk from the station on Metro Line 1 and Metro Line 3.' },
      { q: 'Do you offer short massages for Marol residents?', a: 'Yes. Head massage (30 min, ₹1200) and foot massage (45 min, ₹1200) are popular quick sessions. Full body massage starts at ₹1500.' },
      { q: 'Can I walk in without a booking?', a: 'Walk-ins are welcome, but evenings and weekends fill up, so we suggest calling or messaging on WhatsApp first at 85828 20888.' },
    ],
  }),
  make({
    area: 'Sakinaka',
    distance: '1 metro stop from Saki Naka',
    landmarks: ['Saki Naka Metro', 'Andheri-Kurla Road', 'Kajupada', 'Saki Vihar Road'],
    title: 'Spa Near Sakinaka, Mumbai – Body Massage',
    h1: 'Spa Near Sakinaka, Mumbai',
    metaDesc: 'Spa near Sakinaka – Riya VIP SPA is one metro stop away at Marol Naka. Full body, deep tissue and Thai massage from ₹1500, open 7 days. Call 85828 20888.',
    intro: [
      'Sakinaka is right next door. Riya VIP SPA is one metro stop from Saki Naka station, so guests from Kajupada, Saki Vihar Road and the Andheri-Kurla Road offices can be with us very quickly.',
      'Guests from the Sakinaka business district often choose deep tissue or trigger point massage to ease neck and shoulder strain from long hours at a screen.',
    ],
    directions: [
      'By Metro Line 1: board at Saki Naka and get off at the very next station, Marol Naka.',
      'By road: head west on Andheri-Kurla Road towards Marol Naka – a short auto ride.',
      'Call or WhatsApp us when you reach Marol Naka for the last few steps.',
    ],
    popular: ['deep-tissue-massage', 'trigger-point-massage', 'swedish-massage', 'head-massage'],
    faqs: [
      { q: 'Is there a spa near Sakinaka Metro?', a: 'Riya VIP SPA is one stop from Saki Naka on Metro Line 1 – get off at Marol Naka and we are a short walk away.' },
      { q: 'Which massage is best for neck and shoulder pain?', a: 'Deep tissue (₹2500, 60 min) or trigger point massage (₹2500, 60 min) work best for stubborn knots from desk work. Tell your therapist where it hurts and they will focus there.' },
      { q: 'Are you open on weekends?', a: 'Yes, we are open all 7 days from 10 AM to 10 PM, including Saturdays, Sundays and most holidays.' },
    ],
  }),
  make({
    area: 'Chakala',
    distance: '2 metro stops from Chakala',
    landmarks: ['Chakala Metro', 'MIDC', 'J.B. Nagar', 'Mahakali Caves Road'],
    title: 'Spa Near Chakala & J.B. Nagar, Andheri East',
    h1: 'Spa Near Chakala & J.B. Nagar, Andheri East',
    metaDesc: 'Spa near Chakala, J.B. Nagar and MIDC Andheri East – Riya VIP SPA is 2 metro stops away. Massage from ₹1500, open 10 AM–10 PM daily. Call 85828 20888.',
    intro: [
      'Chakala, J.B. Nagar and the MIDC office belt are just two metro stops from Riya VIP SPA. It is an easy trip for a lunch-break foot massage or an after-work full body session.',
      'Many of our Chakala guests work in the MIDC and Mahakali Caves Road offices and like to book ahead on WhatsApp so their slot is ready when they arrive.',
    ],
    directions: [
      'By Metro Line 1: board at Chakala (J.B. Nagar) and get off at Marol Naka – 2 stops (Airport Road, Marol Naka).',
      'By road: take Andheri-Kurla Road east towards Marol Naka.',
      'Message us on WhatsApp with your arrival time and we will have your room ready.',
    ],
    popular: ['foot-reflexology', 'swedish-massage', 'aroma-oil-massage', 'deep-tissue-massage'],
    faqs: [
      { q: 'How far is Riya VIP SPA from Chakala Metro?', a: 'Two stops on Metro Line 1 – from Chakala (J.B. Nagar) to Marol Naka, via Airport Road.' },
      { q: 'Can I get a massage in my lunch break?', a: 'Yes. A 30-minute head massage or a 45-minute foot reflexology session fits easily into a long lunch break. Book ahead on WhatsApp so there is no waiting.' },
      { q: 'Do you serve guests from MIDC and Mahakali Caves Road?', a: 'Yes, many of our regular guests work in MIDC and along Mahakali Caves Road. We are open 10 AM to 10 PM every day.' },
    ],
  }),
  make({
    area: 'Ghatkopar',
    distance: '4 metro stops from Ghatkopar',
    landmarks: ['Ghatkopar Metro', 'LBS Marg', 'Asalpha', 'Jagruti Nagar'],
    title: 'Spa Near Ghatkopar – Massage on Metro Line 1',
    h1: 'Spa Near Ghatkopar, Mumbai',
    metaDesc: 'Spa near Ghatkopar on Metro Line 1 – Riya VIP SPA at Marol Naka is 4 stops away. Full body, Thai and couple massage from ₹1500. Call 85828 20888 to book.',
    intro: [
      'If you live or work in Ghatkopar, Asalpha or Jagruti Nagar, Riya VIP SPA is a direct ride on Metro Line 1 – no change of trains needed.',
      'Ghatkopar guests often make an evening of it with a couple massage or a longer hot stone session, since the metro makes the trip back home simple.',
    ],
    directions: [
      'By Metro Line 1: board at Ghatkopar and get off at Marol Naka – 4 stops (Jagruti Nagar, Asalpha, Saki Naka, Marol Naka).',
      'By road: take Andheri-Ghatkopar Link Road / Andheri-Kurla Road towards Marol Naka.',
      'Call us at 85828 20888 when you reach Marol Naka.',
    ],
    popular: ['couple-massage-in-mumbai', 'hot-stone-massage', 'thai-massage', 'balinese-massage'],
    faqs: [
      { q: 'Is there a direct metro from Ghatkopar to Riya VIP SPA?', a: 'Yes. Metro Line 1 runs directly from Ghatkopar to Marol Naka in 4 stops, and we are near Marol Naka station.' },
      { q: 'Do you offer couple massage?', a: 'Yes. Our couple massage is ₹4000 for 60 minutes, with two therapists working side by side in a shared private room.' },
      { q: 'What are your timings?', a: 'We are open every day from 10 AM to 10 PM. Book ahead for weekend evenings.' },
    ],
  }),
  make({
    area: 'Powai',
    distance: 'Via Saki Vihar Road',
    landmarks: ['Hiranandani Gardens', 'Saki Vihar Road', 'JVLR', 'Powai Lake'],
    title: 'Spa Near Powai – Full Body Massage in Andheri East',
    h1: 'Spa Near Powai, Mumbai',
    metaDesc: 'Spa near Powai and Hiranandani – Riya VIP SPA in Andheri East is a short drive down Saki Vihar Road. Massage from ₹1500, open daily. Call 85828 20888.',
    intro: [
      'Powai and Hiranandani residents reach Riya VIP SPA by a short drive down Saki Vihar Road to Saki Naka and on to Marol Naka. It is a simple trip for a weekend massage away from the Powai rush.',
      'Popular choices with our Powai guests are Balinese and aroma oil massage for deep relaxation, and Thai massage for anyone who spends long hours sitting.',
    ],
    directions: [
      'By road: take Saki Vihar Road from Powai to Saki Naka, then Andheri-Kurla Road to Marol Naka.',
      'From Hiranandani Gardens or JVLR, a cab or auto is the easiest option.',
      'Call or WhatsApp us at 85828 20888 for exact directions and parking help.',
    ],
    popular: ['balinese-massage', 'aroma-oil-massage', 'thai-massage', 'four-hand-massage'],
    faqs: [
      { q: 'How do I reach Riya VIP SPA from Powai?', a: 'Drive or take an auto down Saki Vihar Road to Saki Naka, then continue on Andheri-Kurla Road to Marol Naka. Call us at 85828 20888 for exact directions.' },
      { q: 'Which massage is best for deep relaxation?', a: 'Balinese (₹2000) and aroma oil massage (₹2500) are our most relaxing 60-minute therapies. For a real treat, try a four hand massage with two therapists.' },
      { q: 'Is parking available?', a: 'Yes, parking is available near the spa. Call ahead and we will guide you.' },
    ],
  }),
  make({
    area: 'Mumbai Airport',
    distance: '1 metro stop from Airport T2',
    landmarks: ['Airport T2 (CSMIA)', 'Airport Road Metro', 'Sahar', 'Andheri-Kurla Road'],
    title: 'Spa Near Mumbai Airport T2 – Massage for Travellers',
    h1: 'Spa Near Mumbai Airport (T2)',
    metaDesc: 'Spa near Mumbai Airport T2 for travellers – Riya VIP SPA at Marol Naka is one metro stop away. Ease jet lag with a full body massage. Call 85828 20888.',
    intro: [
      'Riya VIP SPA is close to Mumbai\'s Chhatrapati Shivaji Maharaj International Airport. Terminal 2 is one stop away on Metro Line 3, and the Airport Road station is one stop away on Metro Line 1.',
      'Travellers come to us before an evening flight, after a long-haul arrival or during a layover. A 60-minute Swedish or deep tissue massage helps with stiffness and jet lag after hours in a cramped seat.',
    ],
    directions: [
      'From Terminal 2 by Metro Line 3 (Aqua Line): board at CSMIA T2 and get off at the next station, Marol Naka.',
      'From Airport Road (Metro Line 1): one stop to Marol Naka.',
      'By cab: a short ride along Sahar Road / Andheri-Kurla Road to Marol Naka. Call us and we will guide your driver.',
    ],
    popular: ['swedish-massage', 'deep-tissue-massage', 'foot-reflexology', 'head-massage'],
    faqs: [
      { q: 'Is there a spa near Mumbai Airport for a layover?', a: 'Yes. Riya VIP SPA is near Marol Naka, one metro stop from Terminal 2 on Metro Line 3. A 45–60 minute massage fits easily into a long layover – please allow for security and travel time.' },
      { q: 'Which massage is best after a long flight?', a: 'Swedish massage (₹1500) eases general stiffness and helps you sleep. Choose deep tissue (₹2500) for a sore back or neck, or foot reflexology (₹1200) for swollen, tired feet.' },
      { q: 'Can I come with luggage?', a: 'Please call ahead at 85828 20888 so we can make space for your bags and confirm a slot that matches your flight time.' },
    ],
  }),
];

// ---------- Western Line stations ----------
// We are in Andheri East – these pages tell guests from each Western Railway
// station exactly how to reach us. Routes use: Western Railway + Metro Line 1
// (Andheri → Marol Naka, 4 stops), Metro 2A (Yellow, Link Road, changes to
// Line 1 at Andheri West / D.N. Nagar, then 6 stops), Metro 7 (Red, Western
// Express Highway, changes to Line 1 at Gundavali / WEH, then 3 stops) and
// Metro 3 (Aqua, direct to Marol Naka).
const WR = (st) => `By local train: take a Western Railway train from ${st} to Andheri, then Metro Line 1 (Blue Line) from Andheri to Marol Naka – 4 stops.`;
const L2A = (st) => `By Metro Line 2A (Yellow Line) along Link Road: board at ${st}, ride to Andheri West (D.N. Nagar), change to Metro Line 1 and ride 6 stops to Marol Naka.`;
const L7 = (st) => `By Metro Line 7 (Red Line) along the Western Express Highway: board at ${st}, ride to Gundavali, change to Metro Line 1 at Western Express Highway station and ride 3 stops to Marol Naka.`;
const L3 = (st) => `By Metro Line 3 (Aqua Line): board at ${st} and ride straight to Marol Naka – no change of trains.`;
const CALL = 'Call or WhatsApp 85828 20888 when you reach Marol Naka and we will guide you to the door.';

const west = (o) => make({
  group: 'western',
  title: `Spa Near ${o.area} – Massage in Andheri East`,
  h1: `Spa Near ${o.area}, Mumbai`,
  ...o,
  directions: [...o.directions, CALL],
  faqs: [
    { q: `How do I reach Riya VIP SPA from ${o.area}?`, a: o.routeAnswer },
    ...o.faqs,
    { q: 'What are your timings and prices?', a: 'We are open every day from 10 AM to 10 PM. Massages start at ₹1200 for a 30-minute head massage and ₹1500 for a full body massage. See our Pricing page for every therapy.' },
  ],
});

const western = [
  west({
    area: 'Dahisar', distance: 'Metro Line 7 or 2A, then Line 1',
    landmarks: ['Dahisar Station', 'Dahisar East Metro', 'Dahisar Check Naka'],
    metaDesc: 'Spa near Dahisar? Riya VIP SPA in Andheri East is a direct metro trip via Line 7 or 2A from Dahisar East. Full body massage from ₹1500. Call 85828 20888.',
    intro: [
      'Dahisar sits at the northern end of Mumbai, and both new metro lines start right here. From Dahisar East you can ride Metro Line 7 down the Western Express Highway or Metro Line 2A along Link Road, and change once to reach us at Marol Naka in Andheri East.',
      'Guests from Dahisar usually plan a longer session to make the trip worthwhile – a 75-minute hot stone massage or a couple massage is a popular choice for a weekend outing.',
    ],
    directions: [L7('Dahisar East'), L2A('Dahisar East'), WR('Dahisar')],
    routeAnswer: 'Take Metro Line 7 from Dahisar East to Gundavali and change to Metro Line 1 for 3 stops to Marol Naka, or take a Western Railway train to Andheri and Metro Line 1 from there.',
    popular: ['hot-stone-massage', 'couple-massage-in-mumbai', 'swedish-massage', 'deep-tissue-massage'],
    faqs: [{ q: 'Is it worth travelling from Dahisar for a massage?', a: 'Many guests from the northern suburbs combine the metro ride with a longer 60–75 minute therapy. Book ahead on WhatsApp so your room is ready when you arrive and there is no waiting.' }],
  }),
  west({
    area: 'Borivali', distance: 'Western line or Metro 7 / 2A to Andheri East',
    landmarks: ['Borivali Station', 'Sanjay Gandhi National Park', 'Borivali West Metro', 'Rashtriya Udyan Metro'],
    metaDesc: 'Spa near Borivali – reach Riya VIP SPA in Andheri East by Western line or Metro 7 from Rashtriya Udyan. Full body, Thai and couple massage from ₹1500.',
    intro: [
      'Borivali guests have three easy ways to reach Riya VIP SPA: a Western Railway train to Andheri, Metro Line 7 from Rashtriya Udyan near Sanjay Gandhi National Park in Borivali East, or Metro Line 2A from Borivali West on Link Road.',
      'Borivali regulars often choose Thai massage or deep tissue massage – both are ideal after long commutes and weekend treks in the National Park.',
    ],
    directions: [WR('Borivali'), L7('Rashtriya Udyan (Borivali East)'), L2A('Borivali West')],
    routeAnswer: 'Take a Western Railway train from Borivali to Andheri, then Metro Line 1 for 4 stops to Marol Naka. From Borivali East you can also take Metro Line 7 from Rashtriya Udyan to Gundavali and change to Line 1.',
    popular: ['thai-massage', 'deep-tissue-massage', 'foot-reflexology', 'couple-massage-in-mumbai'],
    faqs: [{ q: 'Which massage is good after trekking in the National Park?', a: 'Deep tissue massage (₹2500, 60 min) eases sore legs and back, while foot reflexology (₹1200, 45 min) is perfect for tired feet after a long walk.' }],
  }),
  west({
    area: 'Kandivali', distance: 'Western line or Metro 7 / 2A to Andheri East',
    landmarks: ['Kandivali Station', 'Thakur Village', 'Akurli Metro', 'Kandivali West Metro'],
    metaDesc: 'Spa near Kandivali and Thakur Village – Riya VIP SPA in Andheri East is easy by Western line or Metro 7 from Akurli. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'From Kandivali, Riya VIP SPA is an easy trip south. Thakur Village and Kandivali East residents can take Metro Line 7 from Akurli, Kandivali West residents can use Metro Line 2A, and everyone can take the Western line to Andheri.',
      'Our Kandivali guests often book an evening Swedish or aroma oil massage to unwind before heading home.',
    ],
    directions: [WR('Kandivali'), L7('Akurli (Kandivali East)'), L2A('Kandivali West')],
    routeAnswer: 'Take a Western Railway train from Kandivali to Andheri and Metro Line 1 for 4 stops to Marol Naka, or Metro Line 7 from Akurli to Gundavali and change to Line 1 for 3 stops.',
    popular: ['swedish-massage', 'aroma-oil-massage', 'balinese-massage', 'head-massage'],
    faqs: [{ q: 'Is there a direct metro from Thakur Village?', a: 'Metro Line 7 runs from Akurli (Kandivali East) down the Western Express Highway to Gundavali, where you change to Metro Line 1 for 3 stops to Marol Naka.' }],
  }),
  west({
    area: 'Malad', distance: 'Western line or Metro 7 / 2A to Andheri East',
    landmarks: ['Malad Station', 'Mindspace Malad', 'Kurar Metro', 'Malad West Metro'],
    metaDesc: 'Spa near Malad – Riya VIP SPA in Andheri East is a short trip by Western line or Metro 7 from Kurar. Deep tissue, Thai and full body massage from ₹1500.',
    intro: [
      'Malad is one of the closest Western line suburbs to us. Office-goers from Mindspace and Malad West can take Metro Line 2A, Malad East residents can use Metro Line 7 from Kurar, or take a quick Western line train to Andheri.',
      'Desk-heavy jobs in Malad\'s office parks mean neck and shoulder strain is common – our deep tissue and trigger point massages are favourites with Malad guests.',
    ],
    directions: [WR('Malad'), L7('Kurar (Malad East)'), L2A('Malad West')],
    routeAnswer: 'Take a Western Railway train from Malad to Andheri, then Metro Line 1 for 4 stops to Marol Naka. From Malad East, Metro Line 7 from Kurar to Gundavali and a change to Line 1 also works well.',
    popular: ['deep-tissue-massage', 'trigger-point-massage', 'swedish-massage', 'foot-massage'],
    faqs: [{ q: 'Can I get a massage after work in Malad?', a: 'Yes. We are open until 10 PM every day, so you can come straight from Mindspace or Malad offices. Book ahead on WhatsApp for evening slots.' }],
  }),
  west({
    area: 'Goregaon', distance: 'Western line or Metro 7 / 2A to Andheri East',
    landmarks: ['Goregaon Station', 'NESCO', 'Film City', 'Goregaon East Metro'],
    metaDesc: 'Spa near Goregaon, NESCO and Film City – Riya VIP SPA in Andheri East is easy by Metro 7 or Western line. Full body massage from ₹1500. Call 85828 20888.',
    intro: [
      'Goregaon is right next to Andheri. Goregaon East, NESCO and Film City visitors can take Metro Line 7 from Goregaon East, Goregaon West residents can take Metro Line 2A, and the Western line to Andheri is just two stations away.',
      'Visitors to exhibitions at NESCO often stop by for a foot reflexology session after a long day on their feet.',
    ],
    directions: [L7('Goregaon East'), WR('Goregaon'), L2A('Goregaon West')],
    routeAnswer: 'From Goregaon East take Metro Line 7 to Gundavali and change to Metro Line 1 for 3 stops to Marol Naka. Or take a Western Railway train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['foot-reflexology', 'full-body-massage', 'deep-tissue-massage', 'head-massage'],
    faqs: [{ q: 'I am at an exhibition at NESCO – is there a spa nearby?', a: 'Yes. From Goregaon East, Metro Line 7 and a change to Line 1 brings you to Marol Naka in Andheri East. A 45-minute foot reflexology (₹1200) is perfect after a day on your feet.' }],
  }),
  west({
    area: 'Ram Mandir', distance: 'Western line or Metro 2A to Andheri East',
    landmarks: ['Ram Mandir Station', 'Oshiwara', 'Oshiwara Metro'],
    metaDesc: 'Spa near Ram Mandir and Oshiwara – Riya VIP SPA in Andheri East is a quick Western line or Metro 2A ride away. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'Ram Mandir and Oshiwara are just one station from Jogeshwari and minutes from Andheri. Take a slow Western line train to Andheri or Metro Line 2A from Oshiwara and change to Metro Line 1.',
      'Oshiwara guests often book a Balinese or aroma oil massage for an unhurried evening of relaxation.',
    ],
    directions: [WR('Ram Mandir (slow trains stop here)'), L2A('Oshiwara')],
    routeAnswer: 'Take a slow Western Railway train from Ram Mandir to Andheri, then Metro Line 1 for 4 stops to Marol Naka, or Metro Line 2A from Oshiwara to Andheri West and change to Line 1.',
    popular: ['balinese-massage', 'aroma-oil-massage', 'swedish-massage', 'couple-massage-in-mumbai'],
    faqs: [{ q: 'Do fast trains stop at Ram Mandir?', a: 'Only slow Western line trains stop at Ram Mandir. Take a slow train to Andheri, or use Metro Line 2A from Oshiwara.' }],
  }),
  west({
    area: 'Jogeshwari', distance: 'One station from Andheri',
    landmarks: ['Jogeshwari Station', 'JVLR', 'Jogeshwari East Metro'],
    metaDesc: 'Spa near Jogeshwari – Riya VIP SPA is one Western line station away in Andheri East, or via Metro 7 from Jogeshwari East. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'Jogeshwari is the very next station to Andheri, so we are one of the nearest full body spas for Jogeshwari residents. Jogeshwari East and JVLR guests can also take Metro Line 7 from Jogeshwari East.',
      'Being so close, Jogeshwari guests often drop in for a quick 30-minute head massage or a 45-minute full body massage on weekday evenings.',
    ],
    directions: [WR('Jogeshwari'), L7('Jogeshwari East'), 'By road: from Jogeshwari East, take the Western Express Highway south and turn onto Andheri-Kurla Road towards Marol Naka.'],
    routeAnswer: 'Take a Western Railway train one station to Andheri and Metro Line 1 for 4 stops to Marol Naka, or Metro Line 7 from Jogeshwari East to Gundavali and change to Line 1 for 3 stops.',
    popular: ['head-massage', 'full-body-massage', 'swedish-massage', 'thai-massage'],
    faqs: [{ q: 'Is there a quick massage option for Jogeshwari residents?', a: 'Yes. Our head massage (30 min, ₹1200) and full body massage (45 min, ₹1500) fit easily into a weekday evening.' }],
  }),
  west({
    area: 'Vile Parle', distance: 'One station from Andheri',
    landmarks: ['Vile Parle Station', 'Domestic Airport T1', 'Irla', 'Western Express Highway'],
    metaDesc: 'Spa near Vile Parle – Riya VIP SPA in Andheri East is one Western line station away and close to the airport. Full body massage from ₹1500. Call 85828 20888.',
    intro: [
      'Vile Parle is one station from Andheri. Vile Parle East is also very close to Mumbai Airport and Sahar Road, so a short cab ride brings you straight to Marol Naka.',
      'Students, families and airport staff from Vile Parle visit us for Swedish and foot massages – a calm break close to home.',
    ],
    directions: [WR('Vile Parle'), 'By cab from Vile Parle East: head along the Western Express Highway and Sahar Road towards Andheri-Kurla Road and Marol Naka.'],
    routeAnswer: 'Take a Western Railway train one station to Andheri and Metro Line 1 for 4 stops to Marol Naka, or take a short cab from Vile Parle East via Sahar Road.',
    popular: ['swedish-massage', 'foot-massage', 'aroma-oil-massage', 'deep-tissue-massage'],
    faqs: [{ q: 'Is Riya VIP SPA close to Vile Parle East?', a: 'Yes. Vile Parle East is close to the airport and Sahar Road, and a short cab ride brings you to Marol Naka in Andheri East.' }],
  }),
  west({
    area: 'Santacruz', distance: 'Western line or Metro 3 (Aqua) direct',
    landmarks: ['Santacruz Station', 'Santacruz Metro (Line 3)', 'Linking Road', 'Kalina'],
    metaDesc: 'Spa near Santacruz – ride Metro 3 (Aqua Line) straight to Marol Naka for Riya VIP SPA, Andheri East. Thai, deep tissue and full body massage from ₹1500.',
    intro: [
      'Santacruz has a direct connection to us: Metro Line 3 (Aqua Line) runs from Santacruz Metro straight to Marol Naka with no change. Or take the Western line two stations to Andheri.',
      'Santacruz and Kalina guests often book a Thai massage or deep tissue session – an hour that fixes the stiffness from city commutes.',
    ],
    directions: [L3('Santacruz Metro'), WR('Santacruz')],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Santacruz Metro straight to Marol Naka, or a Western Railway train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['thai-massage', 'deep-tissue-massage', 'shiatsu-massage', 'swedish-massage'],
    faqs: [{ q: 'Is there a direct metro from Santacruz to Marol Naka?', a: 'Yes. Metro Line 3 (Aqua Line) runs from Santacruz Metro directly to Marol Naka, the station closest to Riya VIP SPA.' }],
  }),
  west({
    area: 'Khar', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Khar Road Station', 'Linking Road', 'Khar Danda'],
    metaDesc: 'Spa near Khar – Riya VIP SPA in Andheri East is an easy Western line and Metro 1 ride from Khar Road. Couple, Balinese and full body massage from ₹1500.',
    intro: [
      'From Khar Road, take the Western line three stations to Andheri and change to Metro Line 1 for Marol Naka. Outside peak hours, a cab along the Western Express Highway is also quick.',
      'Khar guests often treat themselves to our couple massage or a Balinese massage for a relaxed afternoon away from Linking Road crowds.',
    ],
    directions: [WR('Khar Road'), 'By cab: head north on the Western Express Highway and turn onto Andheri-Kurla Road towards Marol Naka.'],
    routeAnswer: 'Take a Western Railway train from Khar Road to Andheri, then Metro Line 1 for 4 stops to Marol Naka, or a cab via the Western Express Highway.',
    popular: ['couple-massage-in-mumbai', 'balinese-massage', 'four-hand-massage', 'aroma-oil-massage'],
    faqs: [{ q: 'Can I book a couple massage from Khar?', a: 'Yes. Our couple massage is ₹4000 for 60 minutes with two therapists in a shared private room. Book ahead for weekends.' }],
  }),
  west({
    area: 'Bandra', distance: 'Western line or Metro 3 from BKC',
    landmarks: ['Bandra Station', 'Bandra Kurla Complex (BKC)', 'Bandstand', 'Linking Road'],
    metaDesc: 'Spa near Bandra and BKC – take Metro 3 (Aqua Line) from BKC straight to Marol Naka for Riya VIP SPA, Andheri East. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'BKC office-goers have a direct route to us: Metro Line 3 (Aqua Line) runs from the BKC station straight to Marol Naka. Bandra West residents can take the Western line to Andheri and change to Metro Line 1.',
      'Bandra and BKC guests often book a deep tissue or trigger point massage after work to release tension from long hours at a desk.',
    ],
    directions: [L3('BKC (Bandra Kurla Complex)'), WR('Bandra')],
    routeAnswer: 'From BKC take Metro Line 3 (Aqua Line) straight to Marol Naka. From Bandra station, take a Western Railway train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['deep-tissue-massage', 'trigger-point-massage', 'four-hand-massage', 'swedish-massage'],
    faqs: [{ q: 'Is there a spa I can reach from BKC after work?', a: 'Yes. Metro Line 3 (Aqua Line) runs from BKC directly to Marol Naka, and we are open until 10 PM every day.' }],
  }),
  west({
    area: 'Mahim', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Mahim Station', 'Mahim Causeway', 'Mahim Church'],
    metaDesc: 'Spa near Mahim – reach Riya VIP SPA in Andheri East by Western line to Andheri and Metro 1, or Metro 3 from Dadar. Full body massage from ₹1500.',
    intro: [
      'From Mahim, take the Western line to Andheri and change to Metro Line 1 for Marol Naka. Alternatively, head to nearby Dadar and take Metro Line 3 (Aqua Line), which runs straight to Marol Naka.',
      'Mahim guests often make the trip for a longer session – a 60-minute Swedish or aroma oil massage is a lovely way to spend a weekend afternoon.',
    ],
    directions: [WR('Mahim'), L3('Dadar Metro')],
    routeAnswer: 'Take a Western Railway train from Mahim to Andheri and Metro Line 1 for 4 stops to Marol Naka, or take Metro Line 3 (Aqua Line) from Dadar directly to Marol Naka.',
    popular: ['swedish-massage', 'aroma-oil-massage', 'hot-stone-massage', 'foot-reflexology'],
    faqs: [{ q: 'What is the quickest route from Mahim?', a: 'Outside peak hours, a fast Western line train to Andheri and Metro Line 1 to Marol Naka is usually quickest. Metro Line 3 from Dadar avoids changing trains.' }],
  }),
  west({
    area: 'Dadar', distance: 'Metro 3 (Aqua) direct to Marol Naka',
    landmarks: ['Dadar Station', 'Dadar Metro (Line 3)', 'Shivaji Park'],
    metaDesc: 'Spa near Dadar – Metro 3 (Aqua Line) runs from Dadar straight to Marol Naka for Riya VIP SPA, Andheri East. Massage from ₹1500. Call 85828 20888 to book.',
    intro: [
      'Dadar has one of the easiest routes to us: Metro Line 3 (Aqua Line) runs from Dadar Metro straight to Marol Naka with no change. You can also take a fast Western line train to Andheri, or the Central line to Ghatkopar and Metro Line 1 from there.',
      'Dadar guests usually plan a full experience – a hot stone massage, a four hand massage or a couple massage makes the trip special.',
    ],
    directions: [L3('Dadar Metro'), WR('Dadar (fast trains)'), 'By Central line: take a train from Dadar to Ghatkopar, then Metro Line 1 for 4 stops to Marol Naka.'],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Dadar Metro straight to Marol Naka. Alternatively, take a fast Western line train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['hot-stone-massage', 'four-hand-massage', 'couple-massage-in-mumbai', 'thai-massage'],
    faqs: [{ q: 'Is there a direct metro from Dadar to Andheri East?', a: 'Yes. Metro Line 3 (Aqua Line) runs from Dadar directly to Marol Naka in Andheri East, close to Riya VIP SPA.' }],
  }),
];

// ---------- South Mumbai (Western line) ----------
// Metro Line 3 (Aqua) runs from South Mumbai straight to Marol Naka.
const south = [
  west({
    group: 'south', area: 'Churchgate', distance: 'Metro 3 (Aqua) direct to Marol Naka',
    landmarks: ['Churchgate Station', 'Churchgate Metro (Line 3)', 'Nariman Point', 'Marine Drive'],
    metaDesc: 'Spa from Churchgate and Nariman Point – Metro 3 (Aqua Line) runs direct to Marol Naka for Riya VIP SPA, Andheri East. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'Churchgate is at the very start of the Western line, and Metro Line 3 (Aqua Line) now connects it directly to Marol Naka – no change of trains. Office-goers from Nariman Point and Fort can be with us on a single metro ride.',
      'Because the trip is longer, Churchgate guests usually book a full 60–75 minute therapy such as hot stone or deep tissue massage, often at the weekend.',
    ],
    directions: [L3('Churchgate Metro'), WR('Churchgate (fast trains)')],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Churchgate Metro straight to Marol Naka, or a fast Western Railway train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['hot-stone-massage', 'deep-tissue-massage', 'four-hand-massage', 'swedish-massage'],
    faqs: [{ q: 'Is there a direct metro from Churchgate to Andheri East?', a: 'Yes. Metro Line 3 (Aqua Line) runs from Churchgate directly to Marol Naka in Andheri East, close to Riya VIP SPA.' }],
  }),
  west({
    group: 'south', area: 'Marine Lines', distance: 'Western line or Metro 3 to Marol Naka',
    landmarks: ['Marine Lines Station', 'Marine Drive', 'Kalbadevi', 'Metro Cinema'],
    metaDesc: 'Spa from Marine Lines – reach Riya VIP SPA in Andheri East by Western line to Andheri or Metro 3 (Aqua Line) to Marol Naka. Full body massage from ₹1500.',
    intro: [
      'From Marine Lines, take a Western line train to Andheri and change to Metro Line 1, or walk to a nearby Metro Line 3 (Aqua Line) station such as Kalbadevi or Churchgate and ride straight to Marol Naka.',
      'Guests from Marine Lines and Kalbadevi often pair the trip with an aroma oil or Balinese massage for a slow, restful afternoon.',
    ],
    directions: [WR('Marine Lines'), L3('Kalbadevi or Churchgate Metro')],
    routeAnswer: 'Take a Western Railway train from Marine Lines to Andheri and Metro Line 1 for 4 stops, or Metro Line 3 (Aqua Line) from Kalbadevi or Churchgate straight to Marol Naka.',
    popular: ['aroma-oil-massage', 'balinese-massage', 'swedish-massage', 'foot-reflexology'],
    faqs: [{ q: 'Which metro station is closest to Marine Lines?', a: 'Kalbadevi and Churchgate stations on Metro Line 3 (Aqua Line) are both close by, and both run directly to Marol Naka.' }],
  }),
  west({
    group: 'south', area: 'Charni Road', distance: 'Metro 3 from Girgaon, direct',
    landmarks: ['Charni Road Station', 'Girgaon Chowpatty', 'Girgaon Metro (Line 3)'],
    metaDesc: 'Spa from Charni Road and Girgaon – Metro 3 (Aqua Line) from Girgaon runs straight to Marol Naka for Riya VIP SPA, Andheri East. Massage from ₹1500.',
    intro: [
      'Charni Road guests can walk to Girgaon station on Metro Line 3 (Aqua Line) and ride straight to Marol Naka. The Western line to Andheri with a change to Metro Line 1 also works well.',
      'Girgaon and Charni Road guests often choose a relaxing Swedish massage or a couple massage for a weekend treat.',
    ],
    directions: [L3('Girgaon Metro'), WR('Charni Road')],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Girgaon straight to Marol Naka, or a Western Railway train from Charni Road to Andheri and Metro Line 1 for 4 stops.',
    popular: ['swedish-massage', 'couple-massage-in-mumbai', 'head-massage', 'oil-massage'],
    faqs: [{ q: 'How do I reach Riya VIP SPA from Girgaon?', a: 'Girgaon station on Metro Line 3 (Aqua Line) runs directly to Marol Naka in Andheri East – no change of trains needed.' }],
  }),
  west({
    group: 'south', area: 'Grant Road', distance: 'Metro 3 (Aqua) direct to Marol Naka',
    landmarks: ['Grant Road Station', 'Grant Road Metro (Line 3)', 'Nana Chowk'],
    metaDesc: 'Spa from Grant Road – take Metro 3 (Aqua Line) from Grant Road straight to Marol Naka for Riya VIP SPA, Andheri East. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'Grant Road has its own station on Metro Line 3 (Aqua Line), with a direct ride to Marol Naka. You can also take the Western line to Andheri and change to Metro Line 1.',
      'Grant Road guests often book a Thai massage or Shiatsu session – both are energising and leave you feeling light for the journey home.',
    ],
    directions: [L3('Grant Road Metro'), WR('Grant Road')],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Grant Road straight to Marol Naka, or a Western Railway train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['thai-massage', 'shiatsu-massage', 'deep-tissue-massage', 'foot-massage'],
    faqs: [{ q: 'Is there a metro from Grant Road to Andheri East?', a: 'Yes. Grant Road station on Metro Line 3 (Aqua Line) runs directly to Marol Naka in Andheri East.' }],
  }),
  west({
    group: 'south', area: 'Mumbai Central', distance: 'Metro 3 (Aqua) direct to Marol Naka',
    landmarks: ['Mumbai Central Station', 'Mumbai Central Metro (Line 3)', 'Mumbai Central Bus Depot'],
    metaDesc: 'Spa from Mumbai Central – Metro 3 (Aqua Line) runs direct to Marol Naka for Riya VIP SPA, Andheri East. Ideal after a long train or bus journey into Mumbai.',
    intro: [
      'Mumbai Central is a busy terminus for outstation trains and buses, and Metro Line 3 (Aqua Line) runs from here straight to Marol Naka. It is an easy way to recover after a long overnight journey into the city.',
      'Travellers arriving at Mumbai Central often choose a Swedish or deep tissue massage to ease stiffness from hours of sitting, or foot reflexology for swollen feet.',
    ],
    directions: [L3('Mumbai Central Metro'), WR('Mumbai Central')],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Mumbai Central straight to Marol Naka, or a Western Railway train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['swedish-massage', 'deep-tissue-massage', 'foot-reflexology', 'head-massage'],
    faqs: [{ q: 'Can I come for a massage straight after arriving at Mumbai Central?', a: 'Yes. Take Metro Line 3 directly to Marol Naka. Please call 85828 20888 first if you have luggage so we can make space and confirm a slot.' }],
  }),
  west({
    group: 'south', area: 'Mahalaxmi', distance: 'Metro 3 (Aqua) direct to Marol Naka',
    landmarks: ['Mahalaxmi Station', 'Mahalaxmi Metro (Line 3)', 'Mahalaxmi Racecourse'],
    metaDesc: 'Spa from Mahalaxmi – Metro 3 (Aqua Line) from Mahalaxmi runs straight to Marol Naka for Riya VIP SPA, Andheri East. Full body massage from ₹1500.',
    intro: [
      'Mahalaxmi has a station on Metro Line 3 (Aqua Line) with a direct ride to Marol Naka. The Western line to Andheri with a change to Metro Line 1 is the other easy option.',
      'Guests from Mahalaxmi and the racecourse area often book a hot stone or aroma oil massage for an indulgent weekend session.',
    ],
    directions: [L3('Mahalaxmi Metro'), WR('Mahalaxmi')],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Mahalaxmi straight to Marol Naka, or a Western Railway train to Andheri and Metro Line 1 for 4 stops.',
    popular: ['hot-stone-massage', 'aroma-oil-massage', 'balinese-massage', 'couple-massage-in-mumbai'],
    faqs: [{ q: 'Is Mahalaxmi on the Aqua Line?', a: 'Yes. Mahalaxmi is a Metro Line 3 (Aqua Line) station, and the line runs directly to Marol Naka near Riya VIP SPA.' }],
  }),
  west({
    group: 'south', area: 'Lower Parel', distance: 'Western line or Metro 3 from Worli',
    landmarks: ['Lower Parel Station', 'Phoenix Palladium', 'Kamala Mills', 'Worli'],
    metaDesc: 'Spa from Lower Parel and Kamala Mills – reach Riya VIP SPA in Andheri East by Western line to Andheri or Metro 3 from Worli. Massage from ₹1500.',
    intro: [
      'Lower Parel\'s office towers and mills compounds are a fast Western line ride from Andheri, where you change to Metro Line 1. Metro Line 3 (Aqua Line) stations in nearby Worli also run straight to Marol Naka.',
      'Lower Parel professionals often book a deep tissue or trigger point massage to undo long hours at a desk.',
    ],
    directions: [WR('Lower Parel'), L3('Science Museum or Acharya Atre Chowk (Worli)')],
    routeAnswer: 'Take a Western Railway train from Lower Parel to Andheri and Metro Line 1 for 4 stops, or Metro Line 3 (Aqua Line) from a Worli station straight to Marol Naka.',
    popular: ['deep-tissue-massage', 'trigger-point-massage', 'four-hand-massage', 'head-massage'],
    faqs: [{ q: 'Can I come after work from Lower Parel?', a: 'Yes. We are open until 10 PM every day. Book an evening slot on WhatsApp at 85828 20888.' }],
  }),
  west({
    group: 'south', area: 'Prabhadevi', distance: 'Metro 3 from Siddhivinayak, direct',
    landmarks: ['Prabhadevi Station', 'Siddhivinayak Temple', 'Siddhivinayak Metro (Line 3)'],
    metaDesc: 'Spa from Prabhadevi – Metro 3 (Aqua Line) from Siddhivinayak runs straight to Marol Naka for Riya VIP SPA, Andheri East. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'Prabhadevi guests can take Metro Line 3 (Aqua Line) from Siddhivinayak station straight to Marol Naka, or the Western line from Prabhadevi to Andheri and change to Metro Line 1.',
      'Many Prabhadevi guests book a calm Swedish or Balinese massage for a peaceful end to the week.',
    ],
    directions: [L3('Siddhivinayak Metro'), WR('Prabhadevi')],
    routeAnswer: 'Take Metro Line 3 (Aqua Line) from Siddhivinayak straight to Marol Naka, or a Western Railway train from Prabhadevi to Andheri and Metro Line 1 for 4 stops.',
    popular: ['swedish-massage', 'balinese-massage', 'foot-reflexology', 'oil-massage'],
    faqs: [{ q: 'Which metro station serves Prabhadevi?', a: 'Siddhivinayak station on Metro Line 3 (Aqua Line), which runs directly to Marol Naka.' }],
  }),
  west({
    group: 'south', area: 'Matunga Road', distance: 'Western line or Metro 3 from Dadar',
    landmarks: ['Matunga Road Station', 'Matunga', 'Dadar Metro (Line 3)'],
    metaDesc: 'Spa from Matunga Road – reach Riya VIP SPA in Andheri East by Western line to Andheri or Metro 3 (Aqua Line) from Dadar. Full body massage from ₹1500.',
    intro: [
      'From Matunga Road, take a Western line train to Andheri and change to Metro Line 1, or go one stop to Dadar and take Metro Line 3 (Aqua Line) straight to Marol Naka.',
      'Matunga guests often book a foot reflexology or head massage add-on with their full body session.',
    ],
    directions: [WR('Matunga Road'), L3('Dadar Metro')],
    routeAnswer: 'Take a Western Railway train from Matunga Road to Andheri and Metro Line 1 for 4 stops, or Metro Line 3 (Aqua Line) from Dadar straight to Marol Naka.',
    popular: ['full-body-massage', 'foot-reflexology', 'head-massage', 'thai-massage'],
    faqs: [{ q: 'Do fast trains stop at Matunga Road?', a: 'Matunga Road is served by slow Western line trains. Take a slow train to Andheri, or change at Dadar for a fast train or Metro Line 3.' }],
  }),
];

// ---------- Mira Road to Virar (Western line, beyond Dahisar) ----------
const VIRAR_TIP = 'Check that your fast train stops at Andheri; if not, change to a slow train at Borivali.';
const north = [
  west({
    group: 'north', area: 'Mira Road', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Mira Road Station', 'Shanti Nagar', 'Mira-Bhayandar Road'],
    metaDesc: 'Spa for Mira Road guests – Riya VIP SPA in Andheri East is a Western line ride to Andheri plus Metro 1 to Marol Naka. Full body massage from ₹1500.',
    intro: [
      'From Mira Road, take a Western line train to Andheri and change to Metro Line 1 for Marol Naka. You can also reach Dahisar East by road and take Metro Line 7 down the Western Express Highway.',
      'Mira Road guests usually make a longer visit worthwhile – a couple massage or a 75-minute hot stone session is a popular weekend plan.',
    ],
    directions: [WR('Mira Road'), L7('Dahisar East (a short road trip from Mira Road)')],
    routeAnswer: 'Take a Western Railway train from Mira Road to Andheri and Metro Line 1 for 4 stops to Marol Naka, or travel to Dahisar East and take Metro Line 7.',
    popular: ['couple-massage-in-mumbai', 'hot-stone-massage', 'swedish-massage', 'deep-tissue-massage'],
    faqs: [{ q: 'Is Riya VIP SPA worth the trip from Mira Road?', a: 'Many guests from beyond Dahisar plan a longer 60–75 minute therapy. Book ahead on WhatsApp so there is no waiting when you arrive.' }],
  }),
  west({
    group: 'north', area: 'Bhayandar', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Bhayandar Station', 'Bhayandar West', 'Uttan Road'],
    metaDesc: 'Spa for Bhayandar guests – reach Riya VIP SPA in Andheri East by Western line to Andheri and Metro 1 to Marol Naka. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'Bhayandar guests take a Western line train to Andheri and change to Metro Line 1 for Marol Naka. Weekend mornings are usually the most comfortable time to travel.',
      'Popular choices with Bhayandar guests are Thai massage and Balinese massage for a full reset after a busy week.',
    ],
    directions: [WR('Bhayandar')],
    routeAnswer: 'Take a Western Railway train from Bhayandar to Andheri, then Metro Line 1 for 4 stops to Marol Naka.',
    popular: ['thai-massage', 'balinese-massage', 'aroma-oil-massage', 'foot-reflexology'],
    faqs: [{ q: 'When is the best time to travel from Bhayandar?', a: 'Late mornings and weekends avoid the worst of the rush on the Western line. We are open every day from 10 AM.' }],
  }),
  west({
    group: 'north', area: 'Naigaon', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Naigaon Station', 'Naigaon East', 'Juchandra'],
    metaDesc: 'Spa for Naigaon guests – Riya VIP SPA in Andheri East is a Western line trip to Andheri plus Metro 1 to Marol Naka. Full body massage from ₹1500.',
    intro: [
      'From Naigaon, take a Western line train towards Andheri and change to Metro Line 1 for Marol Naka. ' + VIRAR_TIP,
      'Naigaon guests often combine a deep tissue massage with foot reflexology for a complete recovery session.',
    ],
    directions: [WR('Naigaon'), VIRAR_TIP],
    routeAnswer: 'Take a Western Railway train from Naigaon to Andheri (changing at Borivali if needed), then Metro Line 1 for 4 stops to Marol Naka.',
    popular: ['deep-tissue-massage', 'foot-reflexology', 'swedish-massage', 'head-massage'],
    faqs: [{ q: 'Can I book a combined massage session?', a: 'Yes. Ask for a full body massage with a foot reflexology or head massage add-on when you book on WhatsApp at 85828 20888.' }],
  }),
  west({
    group: 'north', area: 'Vasai Road', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Vasai Road Station', 'Vasai West', 'Vasai Fort'],
    metaDesc: 'Spa for Vasai guests – reach Riya VIP SPA in Andheri East by Western line from Vasai Road to Andheri and Metro 1 to Marol Naka. Massage from ₹1500.',
    intro: [
      'Vasai Road guests take a Western line train to Andheri and change to Metro Line 1 for Marol Naka. ' + VIRAR_TIP,
      'Because the journey is longer, Vasai guests usually book a full 60–75 minute therapy or a couple massage and make a day of it.',
    ],
    directions: [WR('Vasai Road'), VIRAR_TIP],
    routeAnswer: 'Take a Western Railway train from Vasai Road to Andheri (changing at Borivali if needed), then Metro Line 1 for 4 stops to Marol Naka.',
    popular: ['couple-massage-in-mumbai', 'hot-stone-massage', 'four-hand-massage', 'thai-massage'],
    faqs: [{ q: 'Do Vasai fast trains stop at Andheri?', a: 'Many do, but not all. Check the train before boarding, or change to a slow train at Borivali for Andheri.' }],
  }),
  west({
    group: 'north', area: 'Nallasopara', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Nallasopara Station', 'Nallasopara East', 'Nallasopara West'],
    metaDesc: 'Spa for Nallasopara guests – Riya VIP SPA in Andheri East is a Western line ride to Andheri plus Metro 1 to Marol Naka. Full body massage from ₹1500.',
    intro: [
      'From Nallasopara, take a Western line train to Andheri and change to Metro Line 1 for Marol Naka. ' + VIRAR_TIP,
      'Nallasopara guests often choose an aroma oil or Swedish massage – deeply relaxing after a long week of commuting.',
    ],
    directions: [WR('Nallasopara'), VIRAR_TIP],
    routeAnswer: 'Take a Western Railway train from Nallasopara to Andheri (changing at Borivali if needed), then Metro Line 1 for 4 stops to Marol Naka.',
    popular: ['aroma-oil-massage', 'swedish-massage', 'oil-massage', 'foot-massage'],
    faqs: [{ q: 'Which massage helps after a long daily commute?', a: 'Swedish massage (₹1500) relaxes the whole body, while deep tissue (₹2500) targets a sore back and neck from long train rides.' }],
  }),
  west({
    group: 'north', area: 'Virar', distance: 'Western line to Andheri, then Metro 1',
    landmarks: ['Virar Station', 'Virar West', 'Jivdani Temple'],
    metaDesc: 'Spa for Virar guests – reach Riya VIP SPA in Andheri East by Western line from Virar to Andheri and Metro 1 to Marol Naka. Massage from ₹1500. Call 85828 20888.',
    intro: [
      'Virar is the northern end of the Western suburban line. Take a train towards Andheri and change to Metro Line 1 for Marol Naka. ' + VIRAR_TIP,
      'Virar guests usually plan a weekend visit and choose a longer therapy – four hand massage or a 75-minute hot stone massage are favourites.',
    ],
    directions: [WR('Virar'), VIRAR_TIP],
    routeAnswer: 'Take a Western Railway train from Virar to Andheri (changing at Borivali if needed), then Metro Line 1 for 4 stops to Marol Naka.',
    popular: ['four-hand-massage', 'hot-stone-massage', 'couple-massage-in-mumbai', 'deep-tissue-massage'],
    faqs: [{ q: 'Should I book ahead if I am coming from Virar?', a: 'Yes, please. Message us on WhatsApp at 85828 20888 with your expected arrival time so your therapist and room are ready.' }],
  }),
];

// ---------- Target keyword: "Full Body Spa Center in/near <area>" ----------
// "in" only where the spa really is (Marol, Andheri East); everywhere else "near",
// so the business address is never misrepresented.
const KW = { Marol: 'in Marol, Andheri East', Andheri: 'Near Andheri Station', 'Mumbai Airport': 'Near Mumbai Airport T2' };
const withKeyword = (l) => {
  const where = KW[l.area] || `Near ${l.area}`;
  const kw = `Full Body Spa Center ${where}`;
  const tail = ` Massage from ₹1500, open daily 10 AM–10 PM. Call 85828 20888.`;
  const kwText = `Full body spa center ${where.replace(/^Near /, 'near ')}`;
  const lead = l.area === 'Marol'
    ? `${kwText} – Riya VIP SPA is a short walk from Marol Naka Metro.`
    : l.group === 'nearby'
      ? `${kwText} – Riya VIP SPA, by Marol Naka Metro, Andheri East.`
      : `${kwText} – Riya VIP SPA in Andheri East, with the quickest route from ${l.area}.`;
  let metaDesc = lead + tail;
  if (metaDesc.length > 160) metaDesc = lead + ' Massage from ₹1500. Call 85828 20888.';
  if (metaDesc.length > 160) metaDesc = lead + ' Call 85828 20888.';
  return { ...l, keyword: kw, title: kw, h1: kw, metaDesc };
};

module.exports = [...nearby.map((l) => ({ group: 'nearby', ...l })), ...western, ...south, ...north].map(withKeyword);
