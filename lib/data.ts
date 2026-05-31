// ─────────────────────────────────────────────────────────────
// DESIGNER GLASS MELBOURNE — SITE DATA
// Edit this file to update all content across the site.
// ─────────────────────────────────────────────────────────────

const BASE = 'https://www.designerglassmelbourne.com/wp-content/uploads/2025/12'

// ─── SITE CONFIG ──────────────────────────────────────────────
export const SITE = {
  name: 'Designer Glass Melbourne',
  tagline: 'Custom Decorative Glass Art',
  email: 'contact@designerglassmelbourne.com',
  phone: {
    alethea: { label: 'Alethea', number: '0432 052 354', href: 'tel:0432052354' },
    amethyst: { label: 'Amethyst', number: '0412 311 351', href: 'tel:0412311351' },
  },
  address: 'Melbourne, Victoria, Australia',
  social: {
    instagram: 'https://www.instagram.com/designerglassmelbourne/',
    facebook: 'https://www.facebook.com/profile.php?id=100062953613419',
  },
}

// ─── HERO SLIDESHOW ───────────────────────────────────────────
export const HERO_SLIDES = [
  { src: `${BASE}/homeshow-garden-collab-.jpg`,           alt: 'Custom stained glass garden piece' },
  { src: `${BASE}/IMG20221208133423_edited.avif`,          alt: 'Custom glass art installation' },
  { src: `${BASE}/e60ca3_40c5094516654ce99375139e2583228fmv2.avif`, alt: 'Decorative glass art' },
]

// ─── INTRO IMAGES ─────────────────────────────────────────────
export const INTRO_IMAGES = [
  { src: `${BASE}/e60ca3_3cdef28a82a94125a008f49fde287c9emv2-1.avif`, alt: 'Designer Glass Melbourne studio work', tall: true },
  { src: `${BASE}/IMG_0176_edited.avif`,                               alt: 'Glass art detail',           tall: false },
  { src: `${BASE}/e60ca3_0c277001598a413c92b75cd04035ca17mv2.avif`,   alt: 'Custom glass installation', tall: false },
]

// ─── SERVICES ─────────────────────────────────────────────────
export const SERVICES = [
  {
    title: 'Door & Side Panels',
    desc: 'Privacy, personalisation, and beauty — handcrafted bespoke glass art that enhances privacy and style while allowing maximum light.',
    img: `${BASE}/Screenshot-31_edited.avif`,
  },
  {
    title: 'Mirrors',
    desc: 'Eco-conscious decorative glass with a lower carbon footprint compared to traditional stained glass.',
    img: `${BASE}/Screenshot-451.avif`,
  },
  {
    title: 'Garden Sculptures',
    desc: 'Durable and safe — lightweight, seamless, UV-resistant outdoor glass art designed to withstand Victoria\'s diverse weather.',
    img: `${BASE}/blue-birds.avif`,
  },
  {
    title: 'Bespoke Panels',
    desc: 'Limitless design possibilities — no unsightly reinforcement bars, no matter the size or complexity of the project.',
    img: `${BASE}/46e57dec-ecaf-452e-8f5e-15727d9ea458_edited_edited.avif`,
  },
  {
    title: 'Glass Hangings',
    desc: 'Unique framed hangings and LED light boxes for home altars, interiors, and feature walls.',
    img: `${BASE}/IMG_20200228_144531_439_edited.avif`,
  },
  {
    title: 'Skylights',
    desc: 'Enhanced safety features — art glass using film that strengthens windows, making them more resistant to breakage.',
    img: `${BASE}/Screenshot-454_edited.avif`,
  },
  {
    title: 'Business Windows',
    desc: 'Versatile applications for homes, businesses, and churches — adding beauty and a unique touch to any setting.',
    img: `${BASE}/business-stained-glass-.avif`,
  },
  {
    title: 'Cabinets',
    desc: 'Decorative cabinet glass panels backed by our 10-year limited warranty. We stand by the quality of every piece.',
    img: `${BASE}/Screenshot-453.avif`,
  },
]

// ─── WORK SLIDESHOW ───────────────────────────────────────────
// Adjust objectPosition per image to focus on the glass artwork.
// Values: 'center center' | 'center 30%' | '40% top' etc.
export const WORK_SLIDES = [
  {
    src: `${BASE}/e60ca3_4210efabea8846debb75a0f7bc5911a6mv2.jpg`,
    alt: 'Double Glazed Unit',
    caption: 'Double Glazed Unit — in collaboration with One Glass Preston',
    objectPosition: 'center 30%',  // ← adjust this to reframe the image
  },
  {
    src: `${BASE}/e60ca3_bbf0f2efc54549238627b3aae0415a5amv2.jpg`,
    alt: 'Church Renovation',
    caption: 'Church Renovation — memorial bee commission',
    objectPosition: 'center 25%',
  },
  {
    src: `${BASE}/e60ca3_78d3c0ad4ff7487b8abe3bf96933fa8amv2.jpg`,
    alt: 'Art Deco Replica',
    caption: 'Art Deco Replica — inspired by bluestone and wrought iron',
    objectPosition: 'center center',
  },
  {
    src: `${BASE}/e60ca3_5a7d6b5fb4a54b1a9988055076ef8ff1mv2.jpg`,
    alt: 'Ukrainian Bandura',
    caption: 'Ukrainian Bandura — Melbourne Ukrainian Museum installation',
    objectPosition: 'center 20%',
  },
  {
    src: `${BASE}/e60ca3_f87a98ecaa99434fb27bb86207962bc1mv2.jpg`,
    alt: 'Art Deco Upgrade',
    caption: 'Art Deco Upgrade — bathroom window real estate transformation',
    objectPosition: 'center 35%',
  },
  {
    src: `${BASE}/e60ca3_13d21b4bb4cb40c7a6996c2a989eb373mv2.jpg`,
    alt: 'Grand Designs Australia',
    caption: 'Grand Designs Australia — dream home feature piece',
    objectPosition: 'center 30%',
  },
]

// ─── PORTFOLIO ────────────────────────────────────────────────
export const PORTFOLIO_ITEMS = [
  { src: `${BASE}/e60ca3_4210efabea8846debb75a0f7bc5911a6mv2.jpg`,   alt: 'Double Glazed Unit',        caption: 'Double Glazed Unit — in collaboration with One Glass Preston', large: true },
  { src: `${BASE}/e60ca3_f87a98ecaa99434fb27bb86207962bc1mv2.jpg`,   alt: 'Art Deco Upgrade',           caption: 'Art Deco Upgrade — bathroom window privacy' },
  { src: `${BASE}/e60ca3_13d21b4bb4cb40c7a6996c2a989eb373mv2.jpg`,  alt: 'Grand Designs Australia',    caption: 'Grand Designs Australia — dream home contribution' },
  { src: `${BASE}/e60ca3_5a7d6b5fb4a54b1a9988055076ef8ff1mv2.jpg`,  alt: 'Ukrainian Bandura',          caption: 'Ukrainian Bandura — Melbourne Ukrainian Museum' },
  { src: `${BASE}/e60ca3_40c5094516654ce99375139e2583228fmv2.png`,   alt: 'Ukrainian Family Piece',     caption: 'An honour to work with an incredible Ukrainian family' },
  { src: `${BASE}/e60ca3_bbf0f2efc54549238627b3aae0415a5amv2.jpg`,  alt: 'Church Renovation',          caption: 'Church Renovation — memorial bee commission' },
  { src: `${BASE}/e60ca3_78d3c0ad4ff7487b8abe3bf96933fa8amv2.jpg`,  alt: 'Art Deco Replica',           caption: 'Art Deco Replica' },
  { src: `${BASE}/e60ca3_97141ddf04cb4055974d4f73d69e52efmv2.jpg`,  alt: 'Art Deco Garden',            caption: 'Art Deco Garden — early creation' },
  { src: `${BASE}/e60ca3_bdbd6f7197a04058b2153fb57ca0e7a9mv2.jpg`,  alt: 'LED Light Box',              caption: 'LED Light Box — home altar piece' },
  { src: `${BASE}/e60ca3_9174963d113b414e901ccbf6f9385227mv2.jpg`,  alt: 'Bluebells',                  caption: 'Bluebells to Summon the Fairies' },
  { src: `${BASE}/e60ca3_7ba114e836fc4e308a7a7b7e40eec41emv2-1.jpg`, alt: 'Framed with Australian Hardwood', caption: 'Framed with Australian Hardwood' },
  { src: `${BASE}/e60ca3_9b34a2f9d3b64885adce85bd18dfd86dmv2.jpeg`, alt: 'Mount Taranaki New Zealand', caption: 'Mount Taranaki, New Zealand' },
  { src: `${BASE}/e60ca3_51dcd1d1a92041819c77b8b6e027adb6mv2.jpg`,  alt: 'Custom Commission',          caption: 'Custom Commission' },
  { src: `${BASE}/e60ca3_4941538d3eaf44ad95acb7893e291f61mv2.jpg`,  alt: 'Custom Commission',          caption: 'Custom Commission' },
  { src: `${BASE}/e60ca3_be3eca867ac441bdb1f9b6f33cfa6ddemv2.jpg`,  alt: 'Custom Commission',          caption: 'Custom Commission' },
  { src: `${BASE}/e60ca3_c463b5cb3bab4dc380b241e258f8bae9mv2.jpg`,  alt: 'Custom Commission',          caption: 'Custom Commission' },
  { src: `${BASE}/e60ca3_0c277001598a413c92b75cd04035ca17mv2.jpg`,  alt: 'Custom Commission',          caption: 'Custom Commission' },
  { src: `${BASE}/e60ca3_22370d3bfcb74ec48ff31b1dbe9309c4mv2.jpg`,  alt: 'Custom Commission',          caption: 'Custom Commission' },
]

// ─── PROCESS STEPS ────────────────────────────────────────────
export const PROCESS_STEPS = [
  {
    num: '01',
    label: 'Initial Consultation',
    title: 'Measure & envision',
    body: [
      'Every commission begins with measurements and a conversation about your space. Take photos of the area — what you\'re hoping to cover, transform, or enhance — and note the frame type.',
      'We\'ll discuss your vision, whether it\'s inspired by Art Nouveau, geometric precision, nature, or something entirely unique to you. No idea is too ambitious.',
    ],
    img: `${BASE}/IMG_0176_edited.avif`,
    imgAlt: 'Consultation and planning',
    reverse: false,
  },
  {
    num: '02',
    label: 'Design & Collaboration',
    title: 'Your vision, our expertise',
    body: [
      'Unlike traditional stained glass, our modern construction techniques use no lead came and no unsightly reinforcement bars. This gives virtually unlimited design freedom — any shape, any complexity, any size.',
      'We collaborate with you throughout the design phase, sharing sketches and colour options. You\'re part of the creative process — not just the client.',
    ],
    img: `${BASE}/e60ca3_3cdef28a82a94125a008f49fde287c9emv2-1.avif`,
    imgAlt: 'Design process',
    reverse: true,
  },
  {
    num: '03',
    label: 'Crafting Your Piece',
    title: 'Handcrafted in Melbourne',
    body: [
      'Using a UV-bonding process rather than traditional lead, each piece is assembled with precision. The result is airtight, watertight, UV-resistant, and designed to meet building codes for safety glass.',
      'Our glass is lightweight and seamless, making it perfect for Victoria\'s diverse weather conditions. Heat insulation and UV resistance are built in.',
    ],
    img: `${BASE}/e60ca3_40c5094516654ce99375139e2583228fmv2.avif`,
    imgAlt: 'Crafting the glass',
    reverse: false,
  },
  {
    num: '04',
    label: 'Installation & Warranty',
    title: 'Installed to last a lifetime',
    body: [
      'We can work seamlessly with your window installation team — as demonstrated in our Double Glazed Unit collaboration with One Glass Preston — or recommend trusted glaziers in your area.',
      'Every piece is backed by our <strong>10-year limited warranty</strong>. We stand by the quality of our craftsmanship. Your investment is protected.',
    ],
    img: `${BASE}/e60ca3_4210efabea8846debb75a0f7bc5911a6mv2.jpg`,
    imgAlt: 'Installed Double Glazed Unit',
    reverse: true,
  },
]

// ─── ARTISTS ──────────────────────────────────────────────────
export const ARTISTS = [
  {
    name: 'Alethea',
    role: 'Co-Founder & Lead Artist',
    img: `${BASE}/ok-of-us-.avif`,
    bio: [
      'Alethea draws inspiration from nature and the intricate designs of William Morris and Tiffany, creating modern homages to Art Nouveau and Art Deco styles. Over the past four years, she has specialised in commissioned pieces that bring these refined aesthetics into contemporary spaces.',
      'Each creation celebrates nature\'s splendour, designed to enrich and resonate with individual tastes. She is exploring new possibilities with the materials to create framed LED light boxes and garden sculptures with woodworking sculptor and partner, Giles Candy.',
    ],
  },
  {
    name: 'Amethyst',
    role: 'Co-Founder & Artist',
    img: `${BASE}/ok-of-us-.avif`,
    bio: [
      'Amethyst brings a passion for clean lines and geometric precision, influenced by Piet Mondrian and Rene MacKintosh. Her work emphasises the beauty of straight lines and bold shapes, adding a modern touch to the studio\'s collection.',
      'From striking centrepieces to subtle accents, her designs blend sophistication with modernity. Her husband Will Hine is building on his framing and glazier skills to join the team.',
    ],
  },
]

// ─── PRICING STEPS ────────────────────────────────────────────
export const PRICING_STEPS = [
  {
    num: '1',
    title: 'Measure Your Space',
    desc: 'Take measurements of the area where you\'d like your glass art. If possible, note the frame type (wood or steel). Photos of the space are helpful too.',
  },
  {
    num: '2',
    title: 'Share Your Design Idea',
    desc: 'Share a rough idea of the design you have in mind. Seeking inspiration? Search Google or Pinterest and send us screenshots or links.',
  },
  {
    num: '3',
    title: 'Receive Your Free Estimate',
    desc: 'Send us your details via our contact form or email. We\'ll get back to you with a free, no-obligation cost estimate promptly.',
  },
]

export const PRICING_INCLUDES = [
  { title: '10-Year Limited Warranty',   desc: 'We stand by the quality of our craftsmanship' },
  { title: 'UV & Heat Resistant Glass',  desc: 'Perfect for Victoria\'s diverse weather' },
  { title: 'Safety Glass Compliant',     desc: 'Meets Australian building codes' },
  { title: 'Lower Carbon Footprint',     desc: 'Eco-conscious modern techniques' },
  { title: 'Fully Bespoke Design',       desc: 'No templates — every piece is original' },
]

// ─── REPAIR SERVICES ──────────────────────────────────────────
export const REPAIR_SERVICES = [
  {
    title: 'Repair',
    img: `${BASE}/e60ca3_4210efabea8846debb75a0f7bc5911a6mv2.jpg`,
    desc: 'Whether it\'s a cracked panel, a broken bevel, or a damaged lead joint — we assess and repair your existing glass art with care and precision. We\'ll always advise honestly on whether repair or replacement is the better option.',
  },
  {
    title: 'Replicate',
    img: `${BASE}/e60ca3_78d3c0ad4ff7487b8abe3bf96933fa8amv2.jpg`,
    desc: 'Have a piece you love but need more of? Or a damaged panel that needs an exact match? We can replicate existing designs with modern materials — often producing a result that\'s stronger and more UV-resistant than the original.',
  },
  {
    title: 'Replace',
    img: `${BASE}/e60ca3_f87a98ecaa99434fb27bb86207962bc1mv2.jpg`,
    desc: 'Sometimes a fresh start is the right choice. We can replace outdated or irreparably damaged glass art with a brand new commission — using the same space, same frame, but a design that reflects your style today.',
  },
]

// ─── TESTIMONIALS ─────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    quote: 'The piece Alethea created for our front door has completely transformed the entrance to our home. Every morning the light comes through it and it\'s just breathtaking. The whole process was collaborative and fun.',
    author: 'Sarah M.',
    location: 'Fitzroy, Melbourne',
  },
  {
    quote: 'We commissioned a piece for our church renovation and couldn\'t be happier. Amethyst understood exactly what we wanted and the result is more beautiful than we imagined. The 10-year warranty gives us total peace of mind.',
    author: 'Fr. James O.',
    location: 'St Kilda, Melbourne',
  },
  {
    quote: 'I was selling my house and needed to upgrade a dated bathroom window. Designer Glass Melbourne turned an awkward fence view into something stunning. The real estate photos looked amazing and I\'m sure it added value.',
    author: 'Leanne B.',
    location: 'South Yarra, Melbourne',
  },
  {
    quote: 'Alethea created a garden sculpture that perfectly captures the Art Nouveau style I\'d always dreamed of. It\'s weathered beautifully through Melbourne\'s seasons. Couldn\'t recommend more highly.',
    author: 'Greta H.',
    location: 'Hawthorn, Melbourne',
  },
  {
    quote: 'The LED light box for our home altar is simply exquisite. The artists were incredibly respectful of the cultural significance and the final piece is a true treasure. Worth every cent.',
    author: 'Maria K.',
    location: 'Brunswick, Melbourne',
  },
  {
    quote: 'We were featured on Grand Designs Australia and the glass panel Alethea created was one of the standout features the producers commented on. The process was professional, creative, and genuinely joyful.',
    author: 'Felicity & Marc A.',
    location: 'Eltham, Melbourne',
  },
]

// ─── INSPIRATIONAL GALLERY ────────────────────────────────────
export const INSPIRATIONAL_IMAGES = [
  `${BASE}/e60ca3_c0a911733dc542b990f3ba13d747dd54mv2.jpg`,
  `${BASE}/e60ca3_65b79b4bce994909ab568d0d16d7d266mv2.jpg`,
  `${BASE}/e60ca3_a53afbdd224345bbaf29e7fe0d88c293mv2.jpg`,
  `${BASE}/e60ca3_bb83dfb735774b1086fe1f04f30ca9a2mv2.jpg`,
  `${BASE}/e60ca3_8251119d2a4748019aeb36b91e0ea867mv2.jpg`,
  `${BASE}/e60ca3_dc4f7021143b4c539f0ded59de92b48amv2.jpeg`,
  `${BASE}/e60ca3_f36a0c8e29804d7d97696902d9fbe256mv2.jpg`,
  `${BASE}/e60ca3_6f3b8398ddfb4792af5e6fea48d02561mv2.jpg`,
  `${BASE}/e60ca3_7d2f92131826462a8e1ae9c890371476mv2.jpg`,
  `${BASE}/e60ca3_372861362d684f7f9e4c29ad0500dfe4mv2.jpg`,
  `${BASE}/e60ca3_02a21c4c6ad2402bada0bbbbd2f6fac2mv2.jpg`,
  `${BASE}/e60ca3_1eda52cd4ba34c87a58b31eff51f4533mv2.jpg`,
  `${BASE}/e60ca3_f8f24663a6e74e0c9824925cad22566bmv2.jpg`,
  `${BASE}/e60ca3_c47ec92954cb4f30978b6d30689e07ebmv2.jpg`,
  `${BASE}/e60ca3_0610dd69f1204bfda70cdad8b6ba9a36mv2.jpg`,
  `${BASE}/e60ca3_529c23fb22cb4269aa9a327d8fb426c2mv2.jpg`,
  `${BASE}/e60ca3_38240a8400484d3199b26565074cffe3mv2.jpg`,
  `${BASE}/e60ca3_f6228a23885348658ead87e0368659d7mv2.jpg`,
]

// ─── CONTACT FORM SERVICE OPTIONS ─────────────────────────────
export const SERVICE_OPTIONS = [
  'Door & Side Panels',
  'Mirrors',
  'Garden Sculptures',
  'Glass Hangings / LED Light Box',
  'Skylights',
  'Business Windows',
  'Cabinet Glass',
  'Repair / Replicate / Replace',
  'Other Custom Commission',
]
