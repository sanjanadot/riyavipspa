// FAQs, testimonials, offers, booking steps and blog posts.

const faqs = [
  { q: 'What is a full body spa?', a: 'A full body spa is a complete relaxation treatment that usually includes a head-to-toe massage with warm oil, and can be combined with scrubs, steam or specialised therapies like Thai or deep tissue massage.' },
  { q: 'What are the benefits of a full body massage?', a: 'Regular massage relieves stress, eases muscle pain, improves circulation and sleep, boosts mood and helps your body recover from long work hours or workouts.' },
  { q: 'How much does a full body spa cost at Riya VIP SPA?', a: 'Our full body massage starts from ₹1500. Prices vary by therapy and duration – see our Pricing page for the full list.' },
  { q: 'How long does a session last?', a: 'Most sessions are 45 to 90 minutes. Head and foot treatments can be as short as 30 minutes.' },
  { q: 'Do I need to prepare anything before my massage?', a: 'Arrive 10 minutes early, avoid a heavy meal just before your session and let your therapist know about any injuries, allergies or health conditions.' },
  { q: 'What should I wear?', a: 'We provide disposable undergarments, towels and a robe. Your therapist will always keep you properly draped for privacy and comfort.' },
  { q: 'Are your therapists trained?', a: 'Yes. All our therapists are professionally trained and experienced in a wide range of massage techniques.' },
  { q: 'Do I need an appointment?', a: 'Walk-ins are welcome, but we recommend calling or messaging on WhatsApp to reserve your preferred time slot.' },
  { q: 'Where are you located and which areas do you serve?', a: 'We are near Marol Metro Station, Andheri East, Mumbai, and welcome guests from Andheri, Marol, Chakala, J.B. Nagar, Sakinaka, MIDC, SEEPZ, Sahar, Mumbai Airport, Powai, Ghatkopar and nearby areas.' },
  { q: 'What are your timings?', a: 'We are open all 7 days, from 10:00 AM to 10:00 PM.' },
];

const testimonials = [
  { name: 'Priya S.', text: 'Clean rooms, a very polite team and an amazing Swedish massage. My back felt so much better – I will definitely come back.', rating: 5 },
  { name: 'Rahul M.', text: 'Booked a couple massage for our anniversary. The private room and the therapists were wonderful. Great value for money.', rating: 5 },
  { name: 'Ankita D.', text: 'The deep tissue massage released knots I had for months. Easy to reach from Marol metro too!', rating: 5 },
];

const offers = [
  { title: '20% Off Couple Massage', text: 'Treat yourself and your partner on weekdays.' },
  { title: 'Best Price Guaranteed', text: 'Premium therapy at honest, affordable prices.' },
  { title: 'No Hidden Charges', text: 'The price you see is the price you pay.' },
  { title: 'Easy Rescheduling', text: 'Plans changed? Just call or message us.' },
];

const steps = [
  { title: 'Contact Us', text: 'Call or WhatsApp us, or fill in the booking form.' },
  { title: 'Share Your Details', text: 'Tell us the therapy, date and time you prefer.' },
  { title: 'Confirm Your Booking', text: 'We confirm your slot instantly on call or WhatsApp.' },
  { title: 'Visit & Relax', text: 'Walk in, unwind and let our therapists do the rest.' },
];


// Blog posts. In `body`, a line starting with "## " becomes a sub-heading.
// seoTitle: 30–60 characters. metaDesc: 120–160 characters.
const posts = [
  {
    slug: 'massage-spa-close-to-me-how-riya-vip-spa-becomes-your-go-to-spot',
    title: 'Massage Spa Close to Me: Why Riya VIP SPA Becomes Your Go-To Spot',
    seoTitle: 'Massage Spa Close to Me in Andheri East | Riya VIP SPA',
    metaDesc: 'Looking for a massage spa close to you in Andheri East? See what makes Riya VIP SPA worth coming back to – hygiene, trained therapists and honest prices.',
    date: '2026-11-20',
    excerpt: 'Looking for a reliable massage spa close to you in Andheri East? Here is what makes a spa worth coming back to.',
    body: [
      'Finding a spa near you is easy – finding one you trust is not. Cleanliness, trained therapists, transparent pricing and a calm atmosphere are what turn a one-time visit into a habit.',
      '## Hygiene you can see',
      'At Riya VIP SPA every room is sanitised between guests and linen is fresh for every single session. Oils are stored properly and towels are never reused. You should never have to wonder whether a space is clean – it should be obvious the moment you walk in.',
      '## Therapists who listen',
      'Our therapists are trained in several techniques, from Swedish and deep tissue to Thai and hot stone. Before every session they ask about pressure, problem areas and health conditions, so the massage is built around you rather than a fixed routine.',
      '## Prices without surprises',
      'Every therapy and duration is listed on our Pricing page. The price you see is the price you pay – no hidden extras added at the counter.',
      '## Easy to reach',
      'Being just minutes from Marol Naka Metro means you can fit a session into a busy workday without a long commute. Guests from Chakala, Sakinaka, J.B. Nagar, MIDC and the airport area can reach us quickly, and parking is available nearby.',
    ],
  },
  {
    slug: 'discover-the-healing-power-of-kansya-thali-foot-massage',
    title: 'Discover the Healing Power of Kansya Thali Foot Massage',
    seoTitle: 'Kansya Thali Foot Massage: Benefits & What to Expect',
    metaDesc: 'Kansya Thali foot massage uses a bronze bowl and warm ghee to calm the body and mind. Learn its benefits, what happens in a session and who it suits.',
    date: '2026-11-05',
    excerpt: 'An ancient Ayurvedic foot therapy using a bronze bowl – here is why it is so relaxing.',
    body: [
      'Kansya Thali (also called Kansa Vatki) massage is a traditional Ayurvedic foot therapy. A small bowl made of kansa, a bronze alloy of copper and tin, is rubbed gently over the soles of the feet with warm ghee or oil.',
      '## What happens during a session',
      'Your feet are first soaked and cleaned in warm water. The therapist then applies ghee and works the bowl in slow circles across the soles, heels and toes. The smooth metal glides easily and many guests notice the ghee turning slightly grey – a normal reaction between the metal and the oil.',
      '## Traditional benefits',
      'In Ayurveda the practice is believed to balance the body, reduce excess heat and calm the mind. Guests commonly tell us they feel deeply relaxed afterwards and sleep better the same night. It is also a lovely treat for tired feet after long hours of standing or walking.',
      '## Who is it for?',
      'Kansya Thali is gentle and suits most adults. If you have open cuts, infections or a medical condition affecting your feet, please speak to your doctor first and let your therapist know before the session begins.',
      '## Try it at Riya VIP SPA',
      'Ask for Kansya Thali as an add-on to any foot massage or foot reflexology session when you book.',
    ],
  },
  {
    slug: 'riya-vip-spa-best-spa-and-massage-near-me',
    title: 'Riya VIP SPA: Best Spa and Massage Near Me in Andheri',
    seoTitle: 'How to Choose the Right Massage | Riya VIP SPA Andheri',
    metaDesc: 'Swedish, Thai, deep tissue or hot stone? A simple guide from Riya VIP SPA in Andheri East to choosing the massage that fits how you feel today.',
    date: '2026-10-22',
    excerpt: 'Swedish, Thai, deep tissue or hot stone? A quick guide to picking the right massage.',
    body: [
      'With so many therapies on a spa menu, choosing the right one can feel confusing. Here is a simple guide based on how you feel and what you want from your session.',
      '## Swedish massage – for pure relaxation',
      'Long, flowing strokes with light to medium pressure. Swedish massage is ideal for first-timers, stress relief and anyone who simply wants to switch off for an hour.',
      '## Deep tissue massage – for knots and pain',
      'Slower, firmer pressure that reaches the deeper layers of muscle. Choose deep tissue if you have a stiff neck, sore shoulders or lower back pain from long desk hours or workouts.',
      '## Thai massage – for flexibility and energy',
      'Performed on a mat without oil, Thai massage combines acupressure with assisted stretching. You will leave feeling open, light and energised rather than sleepy.',
      '## Hot stone massage – for warmth and comfort',
      'Heated stones relax muscles quickly so the therapist can work with gentler pressure. Perfect on a busy day when you want deep comfort.',
      '## Still not sure?',
      'Tell our team how you feel and what you want from the session – we will suggest the right therapy and the right pressure for you.',
    ],
  },
  {
    slug: 'affordable-full-body-massage-near-me',
    title: 'Affordable Full Body Massage Near Me – Without Compromising Quality',
    seoTitle: 'Affordable Full Body Massage in Andheri | Riya VIP SPA',
    metaDesc: 'Good massage does not have to be expensive. Tips for finding an affordable full body massage in Andheri East without compromising on hygiene or skill.',
    date: '2026-10-08',
    excerpt: 'Good massage does not have to be expensive. Here is how to get the best value.',
    body: [
      'A professional full body massage does not have to cost a fortune. With a little planning you can enjoy regular sessions while still getting trained therapists and a clean, safe space.',
      '## Check published prices',
      'A trustworthy spa lists its prices clearly, by therapy and duration. Avoid places that quote one figure on the phone and add extra charges at the counter. At Riya VIP SPA every price is on our Pricing page.',
      '## Use weekday and happy-hour offers',
      'Spas are usually quieter on weekday mornings, so that is when you will find the best deals. Our Offers page lists current discounts such as happy-hour savings and weekday couple offers.',
      '## Consider a package',
      'If you like a massage every few weeks, a package of four sessions brings the price per visit down noticeably compared with booking one at a time.',
      '## Never compromise on hygiene',
      'Cheap should never mean unclean. Fresh linen, sanitised rooms and trained therapists are non-negotiable – a good spa delivers all three at a fair price.',
    ],
  },
  {
    slug: 'riya-vip-spa-the-best-spa-in-mumbai',
    title: 'Riya VIP SPA – A Relaxing Spa Experience in Mumbai',
    seoTitle: 'Your First Spa Visit: What to Expect | Riya VIP SPA',
    metaDesc: 'Visiting a spa for the first time? From reception to herbal tea after your massage, here is exactly what to expect at Riya VIP SPA in Andheri East.',
    date: '2026-09-25',
    excerpt: 'From the moment you walk in to the cup of herbal tea after – what a visit looks like.',
    body: [
      'If you have never been to a spa before, it is natural to wonder what happens. Here is a step-by-step look at a visit to Riya VIP SPA in Andheri East.',
      '## Arrival and consultation',
      'Arrive about ten minutes early. At reception we will welcome you, confirm your therapy and ask a few quick questions about your health, any injuries and the pressure you prefer.',
      '## Your private room',
      'You will be shown to a clean, private room with soft lighting and music. Your therapist will step out while you change and get comfortable under a fresh towel. You will be properly draped for privacy throughout.',
      '## The massage',
      'Your therapist will check in on pressure during the session. If anything feels too firm, too light or uncomfortable, just say so – the session is about you.',
      '## After your session',
      'Take a few minutes to relax with water or herbal tea before heading back into the city. Drink plenty of water for the rest of the day and avoid heavy exercise straight after a deep tissue massage.',
    ],
  },
];

module.exports = { faqs, testimonials, offers, steps, posts };
