// Site photos – royalty-free stock images from Unsplash (Unsplash License:
// free for commercial use, no attribution required – https://unsplash.com/license).
// `id` is the Unsplash CDN id; `npm run images` downloads WebP files into
// public/images using SEO-friendly file names. Replace with real photos of the
// spa whenever they are available (keep the same file names).
//
// These are representative photos, NOT pictures of Riya VIP SPA itself, so
// alt text describes what is shown + the page topic, never "our room" etc.

const services = {
  'swedish-massage': { id: 'photo-1544161515-4ab6ce6db874', alt: 'Woman relaxing face-down on a massage table during a Swedish massage' },
  'deep-tissue-massage': { id: 'photo-1519824145371-296894a0daa9', alt: 'Therapist applying firm deep tissue massage pressure to a woman’s back' },
  'thai-massage': { id: 'photo-1741522509407-41cfe73b0b75', alt: 'Massage therapist working along the back during a Thai massage session' },
  'hot-stone-massage': { id: 'photo-1600334089648-b0d9d3028eb2', alt: 'Smooth black hot stones placed along the back during a hot stone massage' },
  'head-massage': { id: 'photo-1757066033634-bbbf874ce525', alt: 'Woman receiving a relaxing head massage while lying on a pillow' },
  'foot-massage': { id: 'photo-1675159364615-38e1f6b62282', alt: 'Therapist’s hands massaging a foot with warm oil on a white towel' },
  'couple-massage-in-mumbai': { id: 'photo-1650044252595-cacd425982ff', alt: 'Man enjoying a relaxing back massage, as in a couple massage session' },
  'full-body-massage': { id: 'photo-1519823551278-64ac92734fb1', alt: 'Therapist giving a full body massage with long strokes along the back' },
  'aroma-oil-massage': { id: 'photo-1515377905703-c4788e51af15', alt: 'Amber bottle of aromatherapy massage oil held over the hand' },
  'foot-reflexology': { id: 'photo-1728497872660-cc6b16238c3a', alt: 'Therapist pressing reflex points on the sole during foot reflexology' },
  'shiatsu-massage': { id: 'photo-1591343395082-e120087004b4', alt: 'Black and white photo of a therapist using palm pressure in a Shiatsu-style massage' },
  'trigger-point-massage': { id: 'photo-1745327883508-b6cd32e5dde5', alt: 'Therapist working on tight back muscles during a trigger point massage' },
  'oil-massage': { id: 'photo-1639162906614-0603b0ae95fd', alt: 'Woman receiving a warm oil back massage at a spa' },
  'balinese-massage': { id: 'photo-1775133262667-316bd4d9e5b5', alt: 'Two hands massaging the back with herbal compress balls, a Balinese-style treatment' },
  'four-hand-massage': { id: 'photo-1741522509438-a120c0bb5e88', alt: 'Massage being given along a person’s back during a four hand massage' },
};

// Pool used for location pages (each page gets its own crop + file name)
const locationPool = [
  { id: 'photo-1696841212541-449ca29397cc', alt: 'Woman relaxing with warm stones on her back during a spa massage' },
  { id: 'photo-1600334129128-685c5582fd35', alt: 'Hot stone massage with white flowers beside the massage table' },
  { id: 'photo-1700522924565-9fad1c05469e', alt: 'Woman enjoying a relaxing back massage at a spa' },
  { id: 'photo-1620733723572-11c53f73a416', alt: 'Reed diffuser, rolled white towel and lit candles in a calm spa setting' },
  { id: 'photo-1709755491926-f7aa83748967', alt: 'Therapist giving a soothing back massage to a relaxed guest' },
  { id: 'photo-1598901986949-f593ff2a31a6', alt: 'Gentle face and head massage in a softly lit room' },
  { id: 'photo-1749128839622-9d75ec5ce5fd', alt: 'Guest receiving a relaxing massage on a padded table' },
  { id: 'photo-1787651343620-8d5303006ecb', alt: 'Massage table with a beige sheet in a clean spa treatment room' },
  { id: 'photo-1611073615830-9f76902c10fe', alt: 'Hand massage on a soft brown towel' },
  { id: 'photo-1712638932314-e2b185ca0930', alt: 'Therapist massaging the leg over a white towel' },
  { id: 'photo-1542848285-4777eb2a621e', alt: 'Man falling asleep during a calming massage' },
  { id: 'photo-1749131871347-6d211039ac3e', alt: 'Leg and calf massage to ease tired muscles' },
  { id: 'photo-1757689373248-a6cd07328ba5', alt: 'Guest resting with a warm towel during a spa treatment' },
  { id: 'photo-1757689314932-bec6e9c39e51', alt: 'Hands massaging the forearm with gentle pressure' },
];

// Different crops so pages that share a photo still get a distinct image
const CROPS = ['', '&crop=focalpoint&fp-x=0.35&fp-y=0.45&fp-z=1.4', '&crop=focalpoint&fp-x=0.65&fp-y=0.55&fp-z=1.4'];

// Home page hero slider (wide 16:9 crops)
const hero = [
  { file: 'full-body-spa-center-andheri-east-hot-stone-massage', id: 'photo-1600334129128-685c5582fd35', alt: 'Hot stone massage with white flowers – full body spa center in Andheri East, Mumbai' },
  { file: 'full-body-massage-andheri-east-relaxing-spa', id: 'photo-1544161515-4ab6ce6db874', alt: 'Woman relaxing during a full body massage at a spa in Andheri East, Mumbai' },
  { file: 'spa-near-marol-naka-metro-aromatherapy', id: 'photo-1620733723572-11c53f73a416', alt: 'Aromatherapy diffuser, candles and fresh towel – spa near Marol Naka Metro, Andheri East' },
];

module.exports = { services, locationPool, CROPS, hero };
