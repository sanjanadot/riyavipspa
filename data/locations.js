// "Near X Spa" location pages (/location/<slug>/).
// Each page has its OWN directions, intro and FAQs so it is genuinely useful
// to someone in that neighbourhood (not a copy with the area name swapped).
// Metro facts: Line 1 (Blue, Versova–Ghatkopar) and Line 3 (Aqua) both stop at
// Marol Naka, our nearest station.

const make = (o) => ({
  slug: `near-${o.area.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-spa`,
  name: `Near ${o.area} Spa`,
  ...o,
});

module.exports = [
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
