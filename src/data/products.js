export const WHATSAPP_CONFIG = {
  displayNumber: '+91 7980569836',
  rawNumber: '91 7980569836',
};

export function buildWhatsAppUrl(product) {
  const text = product
    ? `Namaskar Sokher Karigor Team! I would like to book / enquire about "${product.name}" (₹${product.price.toLocaleString('en-IN')}). Please share availability and booking details.`
    : 'Namaskar Sokher Karigor Team! I would like to enquire about your handcrafted bamboo products.';
  return `https://wa.me/${WHATSAPP_CONFIG.rawNumber}?text=${encodeURIComponent(text)}`;
}

export const TEAM_MEMBERS = [
  {
    id: 'member-1',
    name: 'Arun Adak',
    role: 'Founder & Lead Bamboo Craft Artist',
    specialty: 'Curved Bamboo Boat Structures & Kalka Motif Design',
    bio: 'Leads product design, natural smoke curing, and minimal Kalka artistry—blending traditional Bengal bamboo joinery with modern everyday aesthetics.',
    initials: 'AA',
  },
  {
    id: 'member-2',
    name: 'Avijit Adak',
    role: 'Artisan Cluster & Weaving Coordinator',
    specialty: 'Handwoven Kandils & Women Craft Collectives',
    bio: 'Works closely with rural weaving artisans across West Bengal and Assam to coordinate festive lantern editions and fair-wage studio production.',
    initials: 'AA',
  },
  {
    id: 'member-3',
    name: 'Gourav Ganguly',
    role: 'Custom Orders & Client Relations Lead',
    specialty: 'WhatsApp Bookings, Corporate Hampers & Packaging',
    bio: 'Handles direct customer bookings on WhatsApp, custom engraving requests, and 100% plastic-free nationwide dispatch.',
    initials: 'SG',
  },
];

export const CATEGORIES = [
  { id: 'All Products', label: 'All Products' },
  { id: 'Diwali Kandils', label: 'Diwali Kandils', emoji: '🪔', count: 3 },
  { id: 'Stationery & Office', label: 'Stationery & Office' },
  { id: 'Home & Kitchen', label: 'Home & Kitchen' },
  { id: 'Decor & Lifestyle', label: 'Decor & Lifestyle' },
  { id: 'Toys & Crafts', label: 'Toys & Crafts' },
  { id: 'Accessories', label: 'Accessories' },
];

export const PRODUCTS = [
  {
    id: 'kandil-warli-star',
    name: 'Warli Motif Handwoven Bamboo Kandil',
    category: 'Diwali Kandils',
    price: 1150,
    originalPrice: 1450,
    badge: 'Diwali Special',
    rating: 4.9,
    reviews: 94,
    illustrationType: 'lamp',
    dimensions: '28 cm × 28 cm × 34 cm',
    weight: '380 g',
    bambooSpecies: 'Bambusa tulda (Assam & Bengal)',
    artisanOrigin: 'Handwoven & painted by tribal & rural artisan clusters',
    description:
      'Festive geometric bamboo lantern adorned with traditional Warli folk art panels and warm translucent paper lining for a cozy courtyard or balcony glow.',
    careInstructions: [
      'Use a warm LED bulb (max 9W) for safe, cool illumination.',
      'Dust gently with a soft dry cloth after festive seasons.',
      'Store flat or hung in a dry cupboard away from moisture.',
    ],
  },
  {
    id: 'kandil-tower-lantern',
    name: 'Pagoda Lattice Bamboo Festive Kandil',
    category: 'Diwali Kandils',
    price: 1390,
    originalPrice: 1690,
    badge: 'Diwali Special',
    rating: 4.8,
    reviews: 76,
    illustrationType: 'lamp',
    dimensions: '22 cm × 22 cm × 42 cm',
    weight: '430 g',
    bambooSpecies: 'Dendrocalamus hamiltonii',
    artisanOrigin: 'Crafted in Majuli & Siliguri artisan workshops',
    description:
      'Tall tiered bamboo lantern with intricate woven ribs and festive golden-yellow accents that cast warm patterns across entryways.',
    careInstructions: [
      'Pair with a low-heat warm LED bulb.',
      'Wipe dry with a soft brush; avoid water contact.',
    ],
  },
  {
    id: 'kandil-drum-lantern',
    name: 'Cylindrical Fringe Bamboo Hanging Kandil',
    category: 'Diwali Kandils',
    price: 1240,
    originalPrice: 1500,
    badge: 'Diwali Special',
    rating: 4.9,
    reviews: 108,
    illustrationType: 'lamp',
    dimensions: '20 cm Diameter × 36 cm Height',
    weight: '360 g',
    bambooSpecies: 'Matured Hill Bamboo',
    artisanOrigin: 'Hand-split & woven by rural women collectives',
    description:
      'Cylindrical open-weave bamboo lantern finished with delicate natural fibre fringe that sways gently in evening breezes.',
    careInstructions: [
      'Suitable for covered porches, balconies, and indoor corners.',
      'Use warm LED lighting only.',
    ],
  },
  {
    id: 'kalka-boat-centerpiece',
    name: 'Kalka Curve Bamboo Boat Platter',
    category: 'Decor & Lifestyle',
    price: 1850,
    originalPrice: 2200,
    badge: 'Decor & Lifestyle',
    rating: 4.9,
    reviews: 84,
    illustrationType: 'boat',
    dimensions: '38 cm × 14 cm × 11 cm',
    weight: '420 g',
    bambooSpecies: 'Bambusa tulda (Assam & Bengal)',
    artisanOrigin: 'Hand-bent over charcoal flame by master craftsmen in Birbhum & Tripura',
    description:
      'A sleek, heat-curved bamboo vessel inspired by traditional river boats, accented with delicate hand-etched Kalka paisley motifs and sealed with food-safe cold-pressed beeswax.',
    careInstructions: [
      'Wipe clean with a soft damp cloth after serving dry snacks or fruits.',
      'Avoid soaking in water or placing inside a dishwasher.',
      'Re-condition every 4 months with a drop of coconut or beeswax oil.',
    ],
  },
  {
    id: 'insulated-flask',
    name: 'Prakriti Bamboo & Steel Vacuum Flask (500ml)',
    category: 'Home & Kitchen',
    price: 990,
    originalPrice: 1250,
    badge: 'Home & Kitchen',
    rating: 4.9,
    reviews: 215,
    illustrationType: 'flask',
    dimensions: '24 cm Height × 7 cm Diameter',
    weight: '340 g',
    bambooSpecies: 'Moso & Matured Hill Bamboo',
    artisanOrigin: 'Turned & polished in Dimapur, Nagaland',
    description:
      'Matured natural bamboo exterior encasing a 304 food-grade stainless steel vacuum core with a detachable tea infuser strainer. Keeps beverages hot for 12 hours or chilled for 18 hours.',
    careInstructions: [
      'Hand-wash the inner steel chamber with mild soap and warm water.',
      'Dry the outer bamboo shell immediately with a towel after rinsing.',
      'Do not freeze or microwave.',
    ],
  },
  {
    id: 'desk-organizer',
    name: 'Sutra Minimalist Desk & Stationer Caddy',
    category: 'Stationery & Office',
    price: 1290,
    originalPrice: 1550,
    badge: 'Stationery & Office',
    rating: 4.7,
    reviews: 63,
    illustrationType: 'desk',
    dimensions: '26 cm × 12 cm × 10.5 cm',
    weight: '490 g',
    bambooSpecies: 'Bambusa balcooa',
    artisanOrigin: 'Precision-joined in Agartala, Tripura',
    description:
      'Clean architectural compartments with seamless finger-jointed bamboo slats for pens, notebooks, smartphone docking, and daily desk essentials.',
    careInstructions: [
      'Wipe with a dry or slightly damp lint-free cloth.',
      'Natural grain variations make each piece one-of-a-kind.',
    ],
  },
  {
    id: 'tea-chest-set',
    name: 'Heritage 4-Compartment Bamboo Tea Chest',
    category: 'Home & Kitchen',
    price: 1650,
    originalPrice: 1990,
    badge: 'Home & Kitchen',
    rating: 4.9,
    reviews: 97,
    illustrationType: 'teabox',
    dimensions: '22 cm × 22 cm × 9 cm',
    weight: '640 g',
    bambooSpecies: 'Bambusa nutans',
    artisanOrigin: 'Crafted by women-led SHG clusters in Siliguri, West Bengal',
    description:
      'Aromatic smoked-bamboo tea chest with solid brass hinges and four removable inner caddies to preserve Darjeeling and Assam loose-leaf teas.',
    careInstructions: [
      'Keep in a cool, dry pantry away from direct sunlight.',
      'Wipe interior compartments with a dry cloth between refills.',
    ],
  },
  {
    id: 'acoustic-amplifier',
    name: 'Dhwani Bamboo Desk Sound Dock',
    category: 'Toys & Crafts',
    price: 1150,
    originalPrice: 1400,
    badge: 'Toys & Crafts',
    rating: 4.8,
    reviews: 142,
    illustrationType: 'speaker',
    dimensions: '28 cm Length × 9.5 cm Diameter',
    weight: '390 g',
    bambooSpecies: 'Thick-walled Giant Dragon Bamboo',
    artisanOrigin: 'Hand-bored & acoustic-tuned in Shillong, Meghalaya',
    description:
      'Engineered around the natural hollow resonance chamber of mature giant bamboo. Amplifies smartphone audio warmth naturally without wires, batteries, or Bluetooth.',
    careInstructions: [
      'Fits smartphones up to 8.4 cm wide (with slim case).',
      'Clean sound chambers occasionally with a dry soft brush.',
    ],
  },
  {
    id: 'bamboo-keychain-tag',
    name: 'Carved Bamboo Ring Keychain & Bag Tag',
    category: 'Accessories',
    price: 390,
    originalPrice: 490,
    badge: 'Accessories',
    rating: 4.8,
    reviews: 58,
    illustrationType: 'flask',
    dimensions: '9.5 cm × 3.5 cm × 1.2 cm',
    weight: '45 g',
    bambooSpecies: 'Bambusa tulda',
    artisanOrigin: 'Hand-finished by rural craft artisans in West Bengal',
    description:
      'Lightweight everyday bamboo fob paired with a durable metal ring—ideal for house keys, studio pouches, or eco-friendly return gifts.',
    careInstructions: [
      'Wipe clean with a soft dry cloth.',
      'Avoid prolonged immersion in water.',
    ],
  },
];

export const IMPACT_STATS = [
  {
    value: '320+',
    label: 'Rural Artisans Empowered',
    detail: 'Fair-wage craft clusters across Bengal, Assam & Tripura',
  },
  {
    value: '18,500 kg',
    label: 'Single-Use Plastic Replaced',
    detail: 'Through durable everyday home & utility alternatives',
  },
  {
    value: '100%',
    label: 'Chemical-Free Curing',
    detail: 'Traditional smoke, borax-free heat & beeswax finishes',
  },
  {
    value: '3–5 Yrs',
    label: 'Rapid Harvest Cycle',
    detail: 'Regenerative grass harvested without uprooting rhizomes',
  },
];
