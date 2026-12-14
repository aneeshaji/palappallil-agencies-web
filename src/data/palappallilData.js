import heroLivingImg from '../assets/hero-living.webp';
import kitchenImg from '../assets/kitchen.webp';
import hospitalityImg from '../assets/hospitality.webp';
import studioMaterialsImg from '../assets/studio-materials.webp';
import commercialImg from '../assets/commercial.webp';

export const ABOUT_IMAGE = studioMaterialsImg;
export const HERO_FALLBACK_IMAGE = kitchenImg;

const SHOWROOM_MAP_QUERY =
  'Palappallil Agencies, Main Road, Karunagappally, Kollam District, Kerala 690518';

export const COMPANY_INFO = {
  name: 'Palappallil Agencies',
  shortName: 'Palappallil',
  tagline: 'Karunagappally, Kerala · Est. 2018',
  established: '2018',
  location: 'Main Road, Karunagappally, Kollam District, Kerala 690518',
  email: 'sales@palappallilagencies.in',
  phone: '+91 476 262 0184 · +91 98470 02018',
  primaryPhoneDisplay: '+91 98470 02018',
  primaryPhoneHref: 'tel:+919847002018',
  whatsappHref: 'https://wa.me/919847002018',
  hours: 'Mon – Sat · 09:30 AM – 07:30 PM IST',
  mapQuery: SHOWROOM_MAP_QUERY,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(SHOWROOM_MAP_QUERY)}&z=15&output=embed`,
  mapDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    SHOWROOM_MAP_QUERY
  )}`,
};

export const HERO_SHOWCASE = [
  {
    id: 'wardrobes',
    num: '01',
    slug: 'wardrobes',
    category: 'Designer Wardrobes',
    title: 'Vembanad Fluted Wardrobe',
    subtitle: 'Floor-to-ceiling architectural storage with silent soft-close tracks & coastal-grade cores.',
    specs: '2400 × 2100 mm · Bulk MOQ 10+',
    accentColor: '#4f46e5',
    image: kitchenImg,
  },
  {
    id: 'dining',
    num: '02',
    slug: 'dining',
    category: 'Dining Room Tables',
    title: 'Ashtamudi 6-Seater Dining',
    subtitle: 'Sculpted solid timber and honed travertine tops sealed for effortless everyday hosting.',
    specs: '1800 × 950 mm · 4 / 6 / 8-Seater',
    accentColor: '#ff5a5f',
    image: commercialImg,
  },
  {
    id: 'dressing',
    num: '03',
    slug: 'dressing',
    category: 'Designer Dressing Tables',
    title: 'Kollam Arched Vanity',
    subtitle: 'Frameless HD copper-free mirrors, velvet organizer drawers & concealed LED glow.',
    specs: '1050 × 1750 mm · Ready Stock',
    accentColor: '#00c2a8',
    image: hospitalityImg,
  },
];

export const CATEGORY_DOORS = [
  {
    slug: 'wardrobes',
    num: '01',
    category: 'Designer Wardrobes',
    tagline: 'Sliding, Hinged & Walk-In Modular Systems',
    count: '3 Signature Models · Custom Sizes',
    highlight: 'BWP Marine-Grade Core',
    image: kitchenImg,
    tone: 'emerald',
  },
  {
    slug: 'dining',
    num: '02',
    category: 'Dining Room Tables',
    tagline: '4, 6 & 8-Seater Timber & Stone Suites',
    count: '3 Signature Models · Set & Table-Only',
    highlight: 'Stain-Shield PU Coat',
    image: commercialImg,
    tone: 'vermilion',
  },
  {
    slug: 'dressing',
    num: '03',
    category: 'Designer Dressing Tables',
    tagline: 'Arched Mirrors, Concealed Consoles & Stools',
    count: '3 Signature Models · Showroom Ready',
    highlight: '5mm Copper-Free HD Mirror',
    image: hospitalityImg,
    tone: 'champagne',
  },
];

export const MARQUEE_ITEMS = [
  'Designer Wardrobes',
  'Dining Room Tables',
  'Designer Dressing Tables',
  'Bulk & Wholesale Supply',
  'Karunagappally, Kerala',
  'Established 2018',
  'Coastal-Grade Finishes',
  'Builder & Showroom Partners',
];

export const COMPANY_STATS = [
  {
    value: '2018',
    noComma: true,
    label: 'Established in Karunagappally',
    sublabel: 'Trusted Kerala trading hub',
    tone: 'emerald',
  },
  {
    value: '1,200+',
    label: 'Bulk & Retail Deliveries',
    sublabel: 'Homes, builders & showrooms',
    tone: 'vermilion',
  },
  {
    value: '9 Models',
    label: 'Across 3 Core Collections',
    sublabel: 'Custom sizes & finish tones',
    tone: 'champagne',
  },
  {
    value: '100%',
    label: 'Moisture-Tested Cores',
    sublabel: 'Built for coastal humidity',
    tone: 'silk',
  },
];

export const PRODUCT_CATEGORIES = [
  'All',
  'Designer Wardrobes',
  'Dining Room Tables',
  'Designer Dressing Tables',
];

export const CATEGORY_INTROS = {
  All: {
    eyebrow: 'Complete Collection · 9 Models',
    highlight: 'Retail & Wholesale Ready',
    note: 'Every model is engineered in Karunagappally with moisture-tested cores, uniform batch hardware, and protective crating for Kerala delivery.',
  },
  'Designer Wardrobes': {
    eyebrow: 'Category 01 · 3 Models',
    highlight: 'BWP Marine-Grade Cores',
    note: 'Available in sliding, hinged, and loft-integrated formats with silent hydraulic tracks, fluted timber accents, and custom bay widths.',
  },
  'Dining Room Tables': {
    eyebrow: 'Category 02 · 3 Models',
    highlight: '4, 6 & 8-Seater Configurations',
    note: 'Crafted in kiln-seasoned hardwood and honed non-porous travertine with 3-layer heat and stain-resistant matte PU sealants.',
  },
  'Designer Dressing Tables': {
    eyebrow: 'Category 03 · 3 Models',
    highlight: '5mm Copper-Free HD Mirrors',
    note: 'Sculpted bedroom vanities featuring warm 3000K halo illumination, velvet-lined jewelry trays, and concealed bottle storage.',
  },
};

export const PRODUCTS = [
  {
    id: 'vembanad-fluted-wardrobe',
    title: 'Vembanad Fluted Sliding Wardrobe',
    category: 'Designer Wardrobes',
    categorySlug: 'wardrobes',
    badgeTone: 'emerald',
    diagramType: 'wardrobe-sliding',
    series: 'Signature Series',
    dimensions: '2400 × 2100 × 600 mm',
    variants: ['2-Door Sliding (1800 mm)', '2-Door Wide (2400 mm)', '3-Door Walk-In (3000 mm)'],
    moq: '1 Unit · Bulk (10+)',
    leadTime: '10 – 18 Days',
    warranty: '5-Year Track & Core Warranty',
    image: kitchenImg,
    swatches: [
      { name: 'Fluted Teak Walnut', hex: '#6B442A' },
      { name: 'Champagne Anodized', hex: '#D6B88D' },
      { name: 'Deep Malabar Teal', hex: '#143B36' },
    ],
    excerpt:
      'Floor-to-ceiling vertical fluted walnut panels paired with silent soft-close aluminum tracks and modular hanging bays.',
    overview:
      'Engineered for modern master bedrooms and luxury villa projects, the Vembanad wardrobe pairs warm vertical fluting with moisture-resistant high-density core boards built for Kerala’s coastal climate.',
    bulkAdvantage:
      'Precision-cut modular sizing with uniform hardware kits makes this our top choice for apartment builders, resort suites, and regional furniture showrooms.',
    finishes: ['Fluted Teak Walnut', 'Champagne Anodized Frame', 'Soft-Close Tracks', 'Anti-Warp Core'],
    specsTable: [
      { label: 'Core Substrate', value: 'BWP Marine-Grade / High-Density Fiber Core' },
      { label: 'Track Hardware', value: 'Heavy-Duty Silent Soft-Close Aluminum' },
      { label: 'Internal Layout', value: 'Twin Hanging Rods, Locker Drawer & 6 Shelves' },
      { label: 'Climate Treatment', value: 'Edge-Sealed Anti-Humidity Barrier' },
    ],
  },
  {
    id: 'malabar-hinged-wardrobe',
    title: 'Malabar 3-Door Modular Wardrobe',
    category: 'Designer Wardrobes',
    categorySlug: 'wardrobes',
    badgeTone: 'emerald',
    diagramType: 'wardrobe-hinged',
    series: 'Contemporary Line',
    dimensions: '1800 × 2100 × 580 mm',
    variants: ['2-Door Compact (1200 mm)', '3-Door Standard (1800 mm)', '4-Door Master (2400 mm)'],
    moq: '1 Unit · Bulk (15+)',
    leadTime: '7 – 14 Days',
    warranty: '5-Year Hinge & Laminate Warranty',
    image: heroLivingImg,
    swatches: [
      { name: 'Matte Cashmere', hex: '#E7E1D6' },
      { name: 'Natural Oak', hex: '#8C6245' },
      { name: 'Forest Emerald', hex: '#1C4B42' },
    ],
    excerpt:
      'Matte cashmere and warm oak three-door wardrobe featuring integrated brass pulls, internal locker drawers, and linen shelving.',
    overview:
      'Designed for timeless everyday organization, the Malabar 3-Door balances crisp minimalist fronts with deep ergonomic storage bays, full-extension drawer slides, and ventilated back panels.',
    bulkAdvantage:
      'Available in standardized 2-door, 3-door, and 4-door configurations with attractive dealer margins and rapid dispatch from Karunagappally.',
    finishes: ['Matte Cashmere Laminate', 'Natural Oak Grain', 'Brushed Brass Pulls', 'BWP Grade Ply'],
    specsTable: [
      { label: 'Hinge System', value: '110° Concealed Hydraulic Soft-Close' },
      { label: 'Surface Finish', value: 'Anti-Fingerprint Matte Laminate' },
      { label: 'Security', value: 'Integrated Keyed Internal Valuables Drawer' },
      { label: 'Bulk Packaging', value: 'Flat-Pack Foam & Corner-Guarded Carton' },
    ],
  },
  {
    id: 'periyar-loft-wardrobe',
    title: 'Periyar Loft & Glass Wardrobe',
    category: 'Designer Wardrobes',
    categorySlug: 'wardrobes',
    badgeTone: 'emerald',
    diagramType: 'wardrobe-walkin',
    series: 'Atelier Glass',
    dimensions: '2100 × 2400 × 600 mm',
    variants: ['3-Door + Loft (1800 mm)', '4-Door + Loft (2400 mm)', 'Corner L-Suite (Custom)'],
    moq: '1 Unit · Bulk (8+)',
    leadTime: '12 – 20 Days',
    warranty: '5-Year Structural & Glass Frame Warranty',
    image: studioMaterialsImg,
    swatches: [
      { name: 'Smoked Bronze Glass', hex: '#4B3E36' },
      { name: 'Satin Ivory Core', hex: '#EFECE6' },
      { name: 'Espresso Timber', hex: '#2B211C' },
    ],
    excerpt:
      'Full-height wardrobe with integrated overhead loft storage, fluted tinted-glass shutter bay, and sensor-lit accessory rack.',
    overview:
      'Built for contemporary homes demanding maximum vertical storage, the Periyar pairs dust-sealed overhead loft compartments with a smoked-bronze display bay for curated daily attire.',
    bulkAdvantage:
      'Modular loft-separate construction speeds up multi-floor apartment hoisting and installation while keeping showroom display footprints crisp.',
    finishes: ['Toughened Fluted Glass', 'Overhead Loft Bay', 'Motion Sensor Strip', '2mm PVC Edge Band'],
    specsTable: [
      { label: 'Glass Spec', value: '5mm Toughened Tinted / Fluted in Aluminum Profile' },
      { label: 'Loft Capacity', value: '600mm Deep Overhead Seasonal Storage' },
      { label: 'Accessories', value: 'Pull-Out Trouser Rack & Watch Tray' },
      { label: 'Edge Sealing', value: '2mm Zero-Joint Moisture-Proof PUR Banding' },
    ],
  },
  {
    id: 'ashtamudi-dining-table',
    title: 'Ashtamudi 6-Seater Dining Table',
    category: 'Dining Room Tables',
    categorySlug: 'dining',
    badgeTone: 'vermilion',
    diagramType: 'dining-timber',
    series: 'Heritage Woodcraft',
    dimensions: '1800 × 950 × 760 mm',
    variants: ['4-Seater Compact (1350 mm)', '6-Seater Classic (1800 mm)', '8-Seater Grand (2250 mm)'],
    moq: '1 Set · Bulk (5+)',
    leadTime: '10 – 15 Days',
    warranty: '5-Year Joinery & Timber Warranty',
    image: commercialImg,
    swatches: [
      { name: 'Seasoned Dark Teak', hex: '#5A3B28' },
      { name: 'Terracotta Bouclé Chair', hex: '#D44D27' },
      { name: 'Warm Sand Oak', hex: '#E8DFD1' },
    ],
    excerpt:
      'Sculpted solid timber dining room table with chamfered edges, architectural trestle legs, and generous legroom for effortless hosting.',
    overview:
      'A refined centerpiece for family dining rooms and executive hospitality spaces. Seasoned hardwood construction finished in matte polyurethane resists daily spills, heat, and humidity.',
    bulkAdvantage:
      'Supplied as table-only or full 4, 6, and 8-seater dining sets with matching upholstered chairs for showroom floors and residential developments.',
    finishes: ['Seasoned Dark Teak', 'Chamfered Solid Top', 'Matte PU Sealant', 'Tapered Plinth Base'],
    specsTable: [
      { label: 'Timber Grade', value: 'Kiln-Seasoned Hardwood Frame & Top' },
      { label: 'Protective Coat', value: '3-Layer Heat & Stain-Resistant Matte PU' },
      { label: 'Chair Pairing', value: 'Curved Back Timber & Linen/Bouclé Chairs' },
      { label: 'Assembly', value: 'Knockdown Trestle Bolts for Easy Transit' },
    ],
  },
  {
    id: 'travancore-stone-dining',
    title: 'Travancore Stone-Top Dining Suite',
    category: 'Dining Room Tables',
    categorySlug: 'dining',
    badgeTone: 'vermilion',
    diagramType: 'dining-stone',
    series: 'Atelier Edition',
    dimensions: '2100 × 1000 × 760 mm',
    variants: ['6-Seater Stone (1800 mm)', '8-Seater Stone (2100 mm)'],
    moq: '1 Set · Bulk (5+)',
    leadTime: '14 – 21 Days',
    warranty: '5-Year Stone Seal & Base Warranty',
    image: hospitalityImg,
    swatches: [
      { name: 'Honed Travertine', hex: '#DFD5C7' },
      { name: 'Smoked Oak Base', hex: '#7A5438' },
      { name: 'Obsidian Espresso', hex: '#1B1917' },
    ],
    excerpt:
      'Honed composite stone tabletop resting on fluted solid wood pedestals, engineered for stain resistance and contemporary poise.',
    overview:
      'Combining the cool elegance of veined natural stone with warm timber joinery underneath, the Travancore suite elevates open-plan dining spaces without fragile maintenance.',
    bulkAdvantage:
      'Reinforced crate packaging for safe interstate transit; customizable seating capacities (6-seater and 8-seater) for trade buyers.',
    finishes: ['Honed Travertine Surface', 'Smoked Oak Pedestal', 'Curved Corner Profile', 'Stain-Shield Coat'],
    specsTable: [
      { label: 'Top Material', value: '18mm Honed Engineered Travertine / Quartz' },
      { label: 'Edge Profile', value: 'Bullnose Safety-Chamfered Perimeter' },
      { label: 'Base Structure', value: 'Dual Fluted Hardwood Plinth Columns' },
      { label: 'Maintenance', value: 'Non-Porous Turmeric & Coffee Stain Shield' },
    ],
  },
  {
    id: 'kuttanad-bistro-dining',
    title: 'Kuttanad Round 4-Seater Dining Set',
    category: 'Dining Room Tables',
    categorySlug: 'dining',
    badgeTone: 'vermilion',
    diagramType: 'dining-round',
    series: 'Urban Compact',
    dimensions: '1200 Ø × 760 mm',
    variants: ['4-Seater Round (1200 mm)', '5-Seater Round (1350 mm)', 'Table + Bench Combo'],
    moq: '1 Set · Bulk (6+)',
    leadTime: '7 – 14 Days',
    warranty: '5-Year Frame & Finish Warranty',
    image: heroLivingImg,
    swatches: [
      { name: 'Honey Burma Teak', hex: '#9D6740' },
      { name: 'Eucalyptus Sage Pad', hex: '#6EB39D' },
      { name: 'Ivory Bouclé', hex: '#EFE9DE' },
    ],
    excerpt:
      'Circular pedestal dining table designed for social conversation, apartment breakfast nooks, and boutique café hospitality.',
    overview:
      'With a single slatted cylinder pedestal that maximizes knee clearance all around, the Kuttanad Round brings effortless flow to compact city apartments and coastal homestays.',
    bulkAdvantage:
      'Nest-packable chair frames and compact carton volume allow lower freight cost per set for multi-unit apartment and resort projects.',
    finishes: ['Round Bevel Tabletop', 'Slatted Drum Base', 'Water-Repellent Fabric', 'Matte Lacquer'],
    specsTable: [
      { label: 'Tabletop Profile', value: '32mm Solid Timber with Soft Undercut Bevel' },
      { label: 'Pedestal Design', value: 'Weighted Fluted Cylinder with Floor Glides' },
      { label: 'Seating Included', value: '4 Wrap-Around Curved Timber Chairs' },
      { label: 'Space Footprint', value: 'Fits Comfortably in 2.6m × 2.6m Dining Bays' },
    ],
  },
  {
    id: 'kollam-arched-dressing',
    title: 'Kollam Arched Vanity Dressing Table',
    category: 'Designer Dressing Tables',
    categorySlug: 'dressing',
    badgeTone: 'champagne',
    diagramType: 'dressing-arched',
    series: 'Signature Series',
    dimensions: '1050 × 450 × 1750 mm',
    variants: ['Standard Vanity (1050 mm)', 'Wide Dual-Drawer (1250 mm)'],
    moq: '1 Unit · Bulk (10+)',
    leadTime: '7 – 12 Days',
    warranty: '3-Year Mirror Silvering & Hardware Warranty',
    image: studioMaterialsImg,
    swatches: [
      { name: 'Warm Walnut', hex: '#8A5A3B' },
      { name: 'Champagne Trim', hex: '#E7C582' },
      { name: 'Alabaster Stone Top', hex: '#F4EFE6' },
    ],
    excerpt:
      'Contemporary designer dressing table featuring an arched frameless mirror, fluted cosmetic drawers, and warm concealed LED accent lighting.',
    overview:
      'Compact yet sculptural, the Kollam dressing table pairs a scratch-resistant stone-look vanity ledge with partitioned jewelry trays and tall bottle storage tucked neatly behind a side panel.',
    bulkAdvantage:
      'High-demand retail SKU across Kerala showrooms—consistently stocked for quick wholesale replenishment and bedroom package orders.',
    finishes: ['Warm Walnut Veneer', '5mm HD Copper-Free Mirror', 'Partitioned Velvet Tray', 'Soft-Close Runners'],
    specsTable: [
      { label: 'Mirror Spec', value: '5mm Saint-Gobain Equivalent Copper-Free HD' },
      { label: 'Lighting', value: 'Warm 3000K Touch-Dimmer Halo Backlight' },
      { label: 'Organization', value: 'Velvet-Lined Watch & Jewelry Drawer Dividers' },
      { label: 'Companion', value: 'Includes Cushioned Tuck-Under Stool' },
    ],
  },
  {
    id: 'kayal-console-dresser',
    title: 'Kayal Minimalist Console & Mirror',
    category: 'Designer Dressing Tables',
    categorySlug: 'dressing',
    badgeTone: 'champagne',
    diagramType: 'dressing-console',
    series: 'Urban Compact',
    dimensions: '900 × 420 × 1650 mm',
    variants: ['Apartment Compact (900 mm)', 'Suite Console (1100 mm)'],
    moq: '1 Unit · Bulk (12+)',
    leadTime: '7 – 12 Days',
    warranty: '3-Year Hardware & Finish Warranty',
    image: heroLivingImg,
    swatches: [
      { name: 'Warm Chalk Matte', hex: '#EDE8DF' },
      { name: 'Terracotta Pouf', hex: '#D44D27' },
      { name: 'Malabar Emerald', hex: '#153F38' },
    ],
    excerpt:
      'Space-smart floating-leg dressing console with twin push-to-open drawers, brushed bronze accents, and matching cushioned pouf.',
    overview:
      'Created for contemporary apartments and boutique hotel rooms where footprint matters. Clean elevated legs keep floors airy while offering generous everyday vanity storage.',
    bulkAdvantage:
      'Pairs seamlessly with our Malabar and Vembanad wardrobes to create cohesive wholesale bedroom suites.',
    finishes: ['Alabaster Matte Finish', 'Seasoned Ash Legs', 'Brushed Bronze Trim', 'Upholstered Stool'],
    specsTable: [
      { label: 'Leg Clearance', value: 'Elevated 560mm Floor Sweep Clearance' },
      { label: 'Drawer Action', value: 'Push-to-Open Concealed Under-Mount Slides' },
      { label: 'Side Cabinet', value: 'Vertical Bottle & Perfume Organizer Bay' },
      { label: 'Suite Pairing', value: 'Color-Matched to Malabar Wardrobe Series' },
    ],
  },
  {
    id: 'alleppey-tall-vanity',
    title: 'Alleppey Full-Mirror Storage Vanity',
    category: 'Designer Dressing Tables',
    categorySlug: 'dressing',
    badgeTone: 'champagne',
    diagramType: 'dressing-hollywood',
    series: 'Master Suite',
    dimensions: '1150 × 450 × 1850 mm',
    variants: ['Single Tower (1150 mm)', 'Dual Cabinet Vanity (1400 mm)'],
    moq: '1 Unit · Bulk (10+)',
    leadTime: '8 – 15 Days',
    warranty: '3-Year Mirror & Runner Warranty',
    image: hospitalityImg,
    swatches: [
      { name: 'Natural White Oak', hex: '#C29B70' },
      { name: 'Obsidian Frame', hex: '#1F2430' },
      { name: 'Silk Cashmere', hex: '#EAE3D6' },
    ],
    excerpt:
      'Full-length dressing mirror paired with hidden behind-mirror shelving, dual vanity drawers, and integrated power socket.',
    overview:
      'Combining a full-height dressing reflection with a seated makeup desk, the Alleppey maximizes small bedroom corners by hiding skincare and handbag shelves behind its sliding mirror.',
    bulkAdvantage:
      'Top-performing unit for newlywed bedroom sets and compact two-bedroom apartment packages across Kollam and Kochi.',
    finishes: ['Sliding Mirror Door', 'Concealed Power Port', 'Full-Length Reflection', '5-Drawer Bay'],
    specsTable: [
      { label: 'Mirror Door', value: 'Full-Height Shatter-Backed Safety Mirror' },
      { label: 'Hidden Storage', value: '4 Adjustable Behind-Mirror Shelves' },
      { label: 'Utility', value: 'Pre-Routed Grommet for Hair Dryer / Steamer' },
      { label: 'Base Stability', value: 'Anti-Tip Wall Anchor & Leveling Pads' },
    ],
  },
];

export const BULK_TIERS = [
  {
    id: 'home',
    min: 1,
    max: 4,
    label: '1 – 4 Units',
    title: 'Private Residence & Single Orders',
    badge: 'Direct Home',
    accent: 'emerald',
    dispatch: '7 – 12 Days',
    idealFor: 'Individual homes, bedroom upgrades & family dining rooms',
    description:
      'Individual designer wardrobes, dining sets, or dressing tables delivered directly across Kollam & Kerala.',
    perks: [
      'Custom finish & upholstery selection',
      'Direct doorstep delivery in Kerala',
      '1-on-1 sizing guidance',
      'Ready-to-assemble or installed options',
    ],
  },
  {
    id: 'boutique',
    min: 5,
    max: 15,
    label: '5 – 15 Units',
    title: 'Boutique Villas & Resort Suites',
    badge: 'Project Tier',
    accent: 'champagne',
    dispatch: '10 – 15 Days',
    idealFor: 'Homestays, boutique resorts, & multi-bedroom villa furnishings',
    description:
      'Coordinated bedroom and dining suites with matched wood grains across every room.',
    perks: [
      'Volume tier pricing & bundled quotes',
      'Matched wood-grain batches',
      'Priority fabrication schedule',
      'Protective multi-layer corner crating',
    ],
  },
  {
    id: 'project',
    min: 16,
    max: 40,
    label: '16 – 40 Units',
    title: 'Builders & Apartment Projects',
    badge: 'Builder Rate',
    accent: 'vermilion',
    dispatch: '14 – 21 Days',
    idealFor: 'Residential apartment towers, turnkey interior contractors',
    description:
      'Standardized wardrobe and vanity packages engineered for rapid multi-floor site installation.',
    perks: [
      'Dedicated trade account manager',
      'Floor-by-floor staggered dispatch',
      'Moisture-resistant BWP grade cores',
      'Uniform soft-close hardware kits',
    ],
  },
  {
    id: 'wholesale',
    min: 41,
    max: 120,
    label: '40+ Units',
    title: 'Showrooms & Retail Dealers',
    badge: 'Wholesale Partner',
    accent: 'obsidian',
    dispatch: 'Priority Trade Line',
    idealFor: 'Furniture showrooms, regional retail chains & B2B stockists',
    description:
      'High-margin wholesale trading supply for furniture showrooms across Kerala and South India.',
    perks: [
      'Best-in-market wholesale rate structure',
      'Fast-moving SKUs stocked year-round',
      'Custom finish combinations',
      'Dedicated logistics from Karunagappally',
    ],
  },
];

export const MATERIAL_PALETTES = [
  {
    id: 'malabar-teak',
    name: 'Malabar Emerald & Teak',
    subtitle: 'Botanical depth paired with kiln-seasoned timber',
    notes:
      'Rooted in Kerala’s architectural palette, combining satin deep-emerald laminates with warm fluted Burma teak and brushed champagne brass.',
    idealFor: 'Statement Wardrobes · Villa Master Suites · Boutique Stays',
    pairedProduct: 'Vembanad Fluted Sliding Wardrobe',
    pairedProductId: 'vembanad-fluted-wardrobe',
    swatches: [
      { name: 'Malabar Deep Teal', origin: 'Anti-Fingerprint Matte', color: '#0D2422' },
      { name: 'Seasoned Burma Teak', origin: 'Kiln-Dried Grade A', color: '#7D4E31' },
      { name: 'Champagne Gold', origin: 'Anodized Pulls', color: '#E7C582' },
      { name: 'Warm Silk Linen', origin: 'Upholstered Seating', color: '#F0EAE0' },
    ],
  },
  {
    id: 'vermilion-oak',
    name: 'Vermilion & White Oak',
    subtitle: 'Architectural warmth with tactile hardwood grain',
    notes:
      'Introduces rich terracotta-vermilion upholstery and lacquered accents alongside pale white oak and matte stain-shield surfaces.',
    idealFor: '6/8-Seater Dining Sets · Vanity Stools · Contemporary Homes',
    pairedProduct: 'Ashtamudi 6-Seater Dining Table',
    pairedProductId: 'ashtamudi-dining-table',
    swatches: [
      { name: 'Vermilion Terracotta', origin: 'Matte Velvet / Lacquer', color: '#D44D27' },
      { name: 'Natural White Oak', origin: 'Textured Veneer', color: '#C29B70' },
      { name: 'Smoked Walnut', origin: 'Matte PU Sealant', color: '#4E3527' },
      { name: 'Travertine Silk', origin: 'Stain-Resistant Top', color: '#EAE3D6' },
    ],
  },
  {
    id: 'sage-stone',
    name: 'Botanical Sage & Stone',
    subtitle: 'Coastal calm & moisture-proof travertine',
    notes:
      'Non-porous honed travertine paired with soft eucalyptus sage and warm espresso ash—engineered for humid coastal living.',
    idealFor: 'Stone Dining Tables · Dressing Vanities · Hospitality',
    pairedProduct: 'Travancore Stone-Top Dining Suite',
    pairedProductId: 'travancore-stone-dining',
    swatches: [
      { name: 'Eucalyptus Sage', origin: 'Satin Anti-Scratch', color: '#6EB39D' },
      { name: 'Honed Travertine', origin: 'Sealed Matte Stone', color: '#DCD2C3' },
      { name: 'Espresso Ash', origin: 'Deep Stain Timber', color: '#1F1B18' },
      { name: 'Burnished Copper', origin: 'Solid Hardware', color: '#B86943' },
    ],
  },
];

export const MILESTONES = [
  {
    year: '2018',
    tag: 'Foundation',
    title: 'Founded in Karunagappally, Kerala',
    text: 'Palappallil Agencies began operations supplying curated wardrobes and dining furniture to Kollam homeowners and regional dealers.',
  },
  {
    year: '2020',
    tag: 'Expansion',
    title: 'Bulk Trade & Builder Division',
    text: 'Expanded warehousing and quality inspection lines to fulfill multi-unit apartment, villa, and showroom wholesale orders.',
  },
  {
    year: '2023',
    tag: 'Engineering',
    title: 'Coastal-Climate Material Standard',
    text: 'Standardized BWP moisture-resistant substrates, copper-free HD mirrors, and matte PU sealants across all three product lines.',
  },
  {
    year: '2026',
    tag: 'Regional Scale',
    title: '1,200+ Deliveries Across South India',
    text: 'Trusted regional partner for designer wardrobes, dining room tables, and designer dressing tables in retail and bulk volumes.',
  },
];

export const CATEGORY_CARE_GUIDES = {
  wardrobes: {
    careTitle: 'Coastal Wardrobe Care',
    careText: 'Wipe matte laminates and fluted timber gently with a dry or slightly damp microfiber cloth. Keep aluminum sliding tracks clear of dust every quarter.',
    suitePairId: 'kollam-arched-dressing',
    suitePairLabel: 'Pairs seamlessly with Kollam Arched Vanity',
  },
  dining: {
    careTitle: 'Timber & Stone Surface Care',
    careText: 'Use coasters for piping hot cookware and wipe coffee or turmeric spills with a soft neutral-soap cloth to preserve the 3-layer matte PU seal.',
    suitePairId: 'kayal-console-dresser',
    suitePairLabel: 'Coordinate with Kayal Console Suite',
  },
  dressing: {
    careTitle: 'HD Mirror & Velvet Tray Care',
    careText: 'Spray glass cleaner onto a lint-free cloth rather than directly onto edges, and dust partitioned velvet jewelry trays with a soft brush.',
    suitePairId: 'vembanad-fluted-wardrobe',
    suitePairLabel: 'Pairs seamlessly with Vembanad Fluted Wardrobe',
  },
};

export const FEATURED_PRODUCT_IDS = [
  'vembanad-fluted-wardrobe',
  'ashtamudi-dining-table',
  'kollam-arched-dressing',
];

export const QUALITY_PILLARS = [
  {
    code: '01',
    title: 'Kiln-Seasoned Hardwoods',
    desc: 'Every solid-timber dining table and wardrobe frame is moisture-checked below 12% RH to prevent seasonal warping.',
    tone: 'electric',
  },
  {
    code: '02',
    title: 'BWP Marine-Grade Cores',
    desc: 'Boiling-water-proof substrates paired with 2mm zero-joint edge banding shield cabinets against coastal monsoon humidity.',
    tone: 'coral',
  },
  {
    code: '03',
    title: 'Tested Soft-Close Hardware',
    desc: 'Cycle-tested hydraulic hinges, silent sliding tracks, and under-mount vanity runners ensure smooth daily motion for years.',
    tone: 'mint',
  },
  {
    code: '04',
    title: 'Transit-Safe Crate Packing',
    desc: 'Foam-lined corners, moisture-barrier wraps, and knockdown hardware kits keep both retail and 40+ unit wholesale freight pristine.',
    tone: 'electric',
  },
];

export const SECTORS_SERVED = [
  {
    title: 'Retail Homeowners',
    badge: '1 – 4 Units',
    desc: 'Direct showroom-grade pricing on wardrobes, dining sets, and dressing tables delivered to homes across Kerala.',
  },
  {
    title: 'Builders & Developers',
    badge: '16 – 40+ Units',
    desc: 'Standardized bedroom & dining packages with staggered floor-by-floor dispatch for apartment towers.',
  },
  {
    title: 'Furniture Showrooms',
    badge: 'Wholesale Partner',
    desc: 'Fast-moving designer models stocked in Karunagappally with display swatches and healthy dealer margins.',
  },
  {
    title: 'Resorts & Homestays',
    badge: '5 – 20 Suites',
    desc: 'Coastal-humidity resistant finishes and stain-shielded dining tops built for high guest turnover.',
  },
];

export const DELIVERY_DISTRICTS = [
  'Karunagappally & Kollam',
  'Thiruvananthapuram',
  'Alappuzha & Kayamkulam',
  'Pathanamthitta',
  'Kottayam',
  'Ernakulam & Kochi',
  'Thrissur & Palakkad',
  'Interstate South India Bulk',
];

export const PROCESS_STEPS = [
  {
    phase: '01',
    title: 'Share Your Requirement',
    text: 'Choose designer wardrobes, dining tables, or dressing tables along with single or bulk quantities and delivery city.',
    duration: 'Same-Day Response',
  },
  {
    phase: '02',
    title: 'Finish & Quote Approval',
    text: 'Receive itemized trade pricing, dimension sheets, color swatches, and clear dispatch dates within 24 hours.',
    duration: '24h Quotation',
  },
  {
    phase: '03',
    title: 'Precision QC & Crating',
    text: 'Every unit undergoes joinery, hardware alignment, and edge-band quality checks before protective multi-layer crating.',
    duration: 'Multi-Point QC',
  },
  {
    phase: '04',
    title: 'Scheduled Kerala Dispatch',
    text: 'Reliable delivery from our Karunagappally supply hub to homes, showrooms, and project sites with responsive support.',
    duration: '7 – 21 Days',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'We sourced 28 designer wardrobes and matching dressing tables from Palappallil Agencies for our Kollam apartment project. Every unit arrived on schedule with uniform finish quality.',
    author: 'Rajesh Nair',
    role: 'Project Director, Coastal Crest Builders — Kollam',
    projectTag: '28-Unit Builder Contract',
    rating: 5,
  },
  {
    quote:
      'As a retail furniture dealer, reliability matters most. Palappallil Agencies has been our trusted supplier since 2019—their dining room tables and fluted wardrobes move fast on our showroom floor.',
    author: 'Faisal Mohammed',
    role: 'Managing Partner, Malabar Home Living — Alappuzha',
    projectTag: 'Wholesale Showroom Partner',
    rating: 5,
  },
  {
    quote:
      'Our Ashtamudi 6-seater dining table and arched dressing table look timeless in our Karunagappally home. Great build quality and very attentive service.',
    author: 'Anitha & Suresh Menon',
    role: 'Homeowners — Karunagappally, Kerala',
    projectTag: 'Direct Residence Order',
    rating: 5,
  },
];

export const FAQS = [
  {
    category: 'Bulk Orders',
    q: 'What is the minimum order quantity for bulk pricing?',
    a: 'Bulk trade pricing starts at 5+ dining sets or 10+ wardrobe/dressing table units, with deeper wholesale tiers for 16+ and 40+ unit orders.',
  },
  {
    category: 'Retail',
    q: 'Can individual homeowners also purchase single pieces?',
    a: 'Yes! Alongside wholesale and builder supply, we serve homeowners in Karunagappally and across Kerala for single wardrobes, dining suites, and dressing tables.',
  },
  {
    category: 'Materials',
    q: 'Are your furniture finishes suitable for Kerala’s coastal humidity?',
    a: 'Every wardrobe, dining table, and vanity uses seasoned wood or moisture-resistant BWP/high-density substrates with sealed edges and matte PU or anti-fingerprint laminates.',
  },
  {
    category: 'Delivery',
    q: 'How long does dispatch take from Karunagappally?',
    a: 'Stocked retail SKUs ship in 7–12 days across Kerala, while custom-batch bulk orders dispatch in 14–21 days with protective multi-layer crating.',
  },
  {
    category: 'Bulk Orders',
    q: 'Can builders or showrooms request finish swatches before confirming bulk orders?',
    a: 'Yes. We provide physical laminate, veneer, stone, and upholstery swatch kits to verified builders, interior designers, and furniture showroom partners across Kerala.',
  },
];
