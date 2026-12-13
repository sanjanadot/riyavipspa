// ------------------------------------------------------------------
//  Riya VIP SPA — central site settings.
//  Change phone, WhatsApp, address, hours etc. here ONLY; every page
//  reads from this file.
// ------------------------------------------------------------------
module.exports = {
  name: 'Riya VIP SPA',
  tagline: 'Full Body Spa in Andheri East, Mumbai',
  // Live website address (used for canonical URLs, sitemap, social tags).
  // Can be overridden with the SITE_URL environment variable.
  domain: (process.env.SITE_URL || 'https://riyavipspa.com').replace(/\/$/, ''),

  phone: '+91 85828 20888',
  phoneLink: '+918582820888',
  whatsapp: '918582820888',
  whatsappText: 'Hi Riya VIP SPA! I would like to book a massage session.',
  // Telegram chat link. t.me/+<number> opens a chat with the Telegram account on this
  // phone number. Change to https://t.me/<username> if you set a Telegram username.
  telegram: process.env.TELEGRAM_URL || 'https://t.me/+918582820888',
  email: 'swamiji0610@gmail.com',
  // Booking & contact form messages are emailed here (override with NOTIFY_EMAIL)
  notifyEmail: process.env.NOTIFY_EMAIL || 'swamiji0610@gmail.com',

  // Google Search Console HTML-tag verification code
  googleSiteVerification: 'DiG5IJZLAi_-ftc5ZzF5hIuMW6H54Wn6I9VzRttpPF8',
  // IndexNow key (Bing/Yandex instant indexing) – served at /<key>.txt
  indexNowKey: 'a7c293d3b296d0bfdf7b0e91f57640d4',

  address: 'Near Marol Metro Station, Andheri East, Mumbai, Maharashtra',
  landmark: '5 mins from Marol Naka Metro | Easy parking available',
  hours: 'Monday to Sunday, 10:00 AM – 10:00 PM',
  startingPrice: 1500,
  mapEmbed:
    'https://www.google.com/maps?q=Marol+Naka+Metro+Station+Andheri+East+Mumbai&output=embed',

  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#',
  },

  stats: [
    { value: 5000, suffix: '+', label: 'Customers Served' },
    { value: 25, suffix: '+', label: 'Expert Therapists' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
    { value: 35, suffix: '', label: 'Areas Covered' },
  ],

  // Plain-text areas (home & services pages)
  areasServed: [
    'Andheri East & West', 'Chakala', 'J. B. Nagar', 'Mogra', 'Gundavali', 'MIDC',
    'Mahakali Caves Road', 'Kondivita', 'SEEPZ', 'Sahar', 'Sahar Village', 'Mumbai Airport',
    'Chimatpada', 'Sher-e-Punjab', 'Telli Galli', 'Hanuman Nagar', 'Pump House',
    'Old Nagardas Road', 'Andheri-Kurla Road',
  ],
  // Footer areas
  footerAreas: [
    'Andheri', 'Chakala', 'J.B. Nagar', 'Mogra', 'Gundavali', 'MIDC', 'Sahar',
    'Mumbai Airport', 'Kurla', 'Versova', 'Ghatkopar',
  ],
};
