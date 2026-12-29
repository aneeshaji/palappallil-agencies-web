import heroLivingImg from '../assets/hero-living.webp';
import kitchenImg from '../assets/kitchen.webp';
import modularKitchenImg from '../assets/modular-kitchen.jpg';
import hospitalityImg from '../assets/hospitality.webp';
import studioMaterialsImg from '../assets/studio-materials.webp';
import commercialImg from '../assets/commercial.webp';
import bedroomSuiteImg from '../assets/bedroom-suite.webp';
import stairFeatureImg from '../assets/stair-feature.webp';
import stairUnderstorageImg from '../assets/stair-understorage.jpg';
import partitionDividerImg from '../assets/partition-divider.webp';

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
    id: 'kitchen',
    num: '01',
    slug: 'kitchen',
    category: 'Modular Kitchens',
    title: 'Vembanad Fluted Island Kitchen',
    subtitle: 'BWP marine-grade fluted walnut cabinetry, waterfall quartz islands & soft-close hardware built for coastal Kerala cooking.',
    specs: 'L-Shape / Island · BWP 710 Core',
    accentColor: '#2563EB',
    image: modularKitchenImg,
  },
  {
    id: 'hall',
    num: '02',
    slug: 'hall',
    category: 'Living & Hall',
    title: 'Ashtamudi Living Hall & Console',
    subtitle: 'Sculpted architectural TV walls, travertine feature consoles, and sunlit seating zones tailored for open-plan Kerala halls.',
    specs: 'Custom Span · Acoustic & Timber',
    accentColor: '#0EA5E9',
    image: heroLivingImg,
  },
  {
    id: 'bedroom',
    num: '03',
    slug: 'bedroom',
    category: 'Bedroom Systems',
    title: 'Vembanad Fluted Bedroom Suite',
    subtitle: 'Floor-to-ceiling fluted teak wardrobes, sculptural walnut headboards & BWP coastal cores.',
    specs: 'Custom Wall-to-Wall · MOQ 1 / Bulk 10+',
    accentColor: '#FF5E3A',
    image: bedroomSuiteImg,
  },
  {
    id: 'stair',
    num: '04',
    slug: 'stair',
    category: 'Stairs & Understorage',
    title: 'Ashtamudi Stair & Understorage',
    subtitle: '50mm solid Burma teak treads paired with custom under-stair pull-out drawers, pantry bays & concealed storage.',
    specs: '50mm Burma Teak · Under-Stair Cabinetry',
    accentColor: '#F59E0B',
    image: stairUnderstorageImg,
  },
  {
    id: 'partition',
    num: '05',
    slug: 'partition',
    category: 'Designer Partitions',
    title: 'Kollam Louver & Reeded Glass',
    subtitle: 'Rhythmic vertical teak slats and slim matte-steel fluted glass dividers for living-dining separation.',
    specs: 'Up to 3200 mm Height · Fixed / Pivot',
    accentColor: '#10B981',
    image: partitionDividerImg,
  },
];

export const CATEGORY_DOORS = [
  {
    slug: 'kitchen',
    num: '01',
    category: 'Modular Kitchens',
    tagline: 'Island, L-Shape & Tall Pantry BWP Systems',
    count: '3 Signature Models · Custom Layouts',
    highlight: 'IS:710 Marine BWP Core',
    image: kitchenImg,
    tone: 'emerald',
  },
  {
    slug: 'hall',
    num: '02',
    category: 'Living & Hall',
    tagline: 'Feature TV Walls, Foyers & Arch Consoles',
    count: '3 Signature Models · Bespoke Fit',
    highlight: 'Fluted Timber & Stone',
    image: heroLivingImg,
    tone: 'vermilion',
  },
  {
    slug: 'bedroom',
    num: '03',
    category: 'Bedroom Systems',
    tagline: 'Fluted Wardrobes, Canopy Beds & Walk-In Closets',
    count: '3 Signature Models · Custom Bay Sizes',
    highlight: 'BWP Marine-Grade Core',
    image: bedroomSuiteImg,
    tone: 'champagne',
  },
  {
    slug: 'stair',
    num: '04',
    category: 'Stair Under Storage',
    tagline: 'Custom Pull-Out Drawers, Pantry Bays & Concealed Cabinets',
    count: '3 Signature Models · Site-Measured Fit',
    highlight: 'Smart Space Optimization',
    image: stairUnderstorageImg,
    tone: 'emerald',
  },
  {
    slug: 'partition',
    num: '05',
    category: 'Designer Partitions',
    tagline: 'Timber Louvers, Reeded Glass & CNC Privacy Screens',
    count: '3 Signature Models · Fixed & Sliding',
    highlight: 'Acoustic & Light-Filtering',
    image: partitionDividerImg,
    tone: 'vermilion',
  },
];

export const MARQUEE_ITEMS = [
  'Modular Kitchens',
  'Living & Hall Interiors',
  'Bedroom Systems',
  'Architectural Stairs',
  'Designer Partitions',
  'IS:710 Marine BWP Cores',
  'Karunagappally, Kerala',
  'Established 2018',
];

export const COMPANY_STATS = [
  {
    value: '2018',
    noComma: true,
    label: 'Established in Karunagappally',
    sublabel: 'Architectural interiors & supply hub',
    tone: 'emerald',
  },
  {
    value: '1,200+',
    label: 'Homes & Projects Delivered',
    sublabel: 'Kitchens, halls, bedrooms, stairs & partitions',
    tone: 'vermilion',
  },
  {
    value: '15 Models',
    label: 'Across 5 Core Specialties',
    sublabel: 'Kitchen · Hall · Bedroom · Stair · Partition',
    tone: 'champagne',
  },
  {
    value: '100%',
    label: 'Coastal-Tested Timber & BWP',
    sublabel: 'Engineered for Kerala humidity',
    tone: 'silk',
  },
];

export const PRODUCT_CATEGORIES = [
  'All',
  'Modular Kitchens',
  'Living & Hall',
  'Bedroom Systems',
  'Architectural Stairs',
  'Designer Partitions',
];

export const CATEGORY_INTROS = {
  All: {
    eyebrow: 'Complete Collection · 15 Systems',
    highlight: 'Retail & Wholesale Ready',
    note: 'Every modular kitchen, living hall unit, bedroom suite, architectural staircase, and designer partition is engineered in Karunagappally with seasoned hardwoods and IS:710 marine BWP cores.',
  },
  'Modular Kitchens': {
    eyebrow: 'Specialty 01 · 3 Systems',
    highlight: 'IS:710 Waterproof BWP Core',
    note: 'Modular kitchens with fluted walnut or matte acrylic shutters, quartz islands, stainless pull-outs, and zero-joint PUR edge sealing.',
  },
  'Living & Hall': {
    eyebrow: 'Specialty 02 · 3 Systems',
    highlight: 'Architectural Focal Walls',
    note: 'Bespoke living hall paneling, floating media consoles, foyer arch cabinetry, and bar units built for open-plan Kerala homes.',
  },
  'Bedroom Systems': {
    eyebrow: 'Specialty 03 · 3 Systems',
    highlight: 'BWP Marine-Grade Cores',
    note: 'Bedroom architecture — fluted wardrobes, walk-in closets, walnut headboards, floating nightstands, and cove-lit vanity bays.',
  },
  'Architectural Stairs': {
    eyebrow: 'Specialty 04 · 3 Systems',
    highlight: '50mm Kiln-Seasoned Hardwood',
    note: 'Cantilevered floating stairs, dual-stringer staircases, and spiral systems with toughened glass and brushed brass rails.',
  },
  'Designer Partitions': {
    eyebrow: 'Specialty 05 · 3 Systems',
    highlight: 'Fixed, Pivot & Sliding Bays',
    note: 'Define living-dining zones and foyers with vertical teak louvers, slimline reeded glass frames, and CNC architectural screens.',
  },
};

export const PRODUCTS = [
  {
    id: 'vembanad-fluted-kitchen',
    title: 'Vembanad Fluted Island Kitchen',
    category: 'Modular Kitchens',
    categorySlug: 'kitchen',
    badgeTone: 'emerald',
    diagramType: 'kitchen-island',
    series: 'Signature Kitchen',
    dimensions: '3600 × 2700 mm + Island',
    variants: ['Island + Tall Wall (3600 mm)', 'Parallel Galley + Island', 'Custom Villa Span'],
    moq: '1 Kitchen · Builder Bulk',
    leadTime: '14 – 21 Days',
    warranty: '10-Year Carcass & Hardware Warranty',
    image: kitchenImg,
    swatches: [
      { name: 'Fluted Dark Walnut', hex: '#5E3B25' },
      { name: 'Taj Mahal Quartz', hex: '#EAE3D8' },
      { name: 'Brushed Brass Tapware', hex: '#C59B5F' },
    ],
    excerpt:
      'Vertical fluted walnut tall cabinets paired with a bookmatched waterfall quartz island, concealed appliance bay, and silent soft-close drawers.',
    overview:
      'Designed as the architectural heart of modern Kerala homes, the Vembanad Island Kitchen pairs boiling-waterproof IS:710 marine plywood carcasses with warm fluted timber shutters and heavy-duty tandem drawer boxes.',
    bulkAdvantage:
      'Pre-drilled modular carcass packs and standardized stone templates speed up multi-unit apartment kitchen installations.',
    finishes: ['Fluted Walnut Shutters', 'IS:710 Marine BWP', '20mm Quartz Waterfall', 'Tandem Soft-Close'],
    specsTable: [
      { label: 'Carcass Substrate', value: '18mm IS:710 Marine-Grade Waterproof BWP Plywood' },
      { label: 'Drawer Hardware', value: '40 kg / 60 kg Full-Extension Soft-Close Tandem Boxes' },
      { label: 'Countertop Spec', value: '20mm Non-Porous Engineered Quartz with Mitred Apron' },
      { label: 'Moisture Seal', value: '2mm Zero-Joint PUR Edge Banding on All Shutters' },
    ],
  },
  {
    id: 'malabar-coastal-kitchen',
    title: 'Malabar Marine-Core L-Shape Kitchen',
    category: 'Modular Kitchens',
    categorySlug: 'kitchen',
    badgeTone: 'emerald',
    diagramType: 'kitchen-lshape',
    series: 'Coastal Utility',
    dimensions: '3000 × 2400 × 2400 mm',
    variants: ['Compact L-Shape (2700 mm)', 'Standard L + Breakfast Counter', 'U-Shape Master'],
    moq: '1 Kitchen · Bulk (8+)',
    leadTime: '12 – 18 Days',
    warranty: '10-Year BWP & Hinge Warranty',
    image: studioMaterialsImg,
    swatches: [
      { name: 'Anti-Fingerprint Cashmere', hex: '#E6E0D4' },
      { name: 'Natural Burma Teak', hex: '#7D4E31' },
      { name: 'Eucalyptus Matte', hex: '#4B7266' },
    ],
    excerpt:
      'Ergonomic L-shaped coastal kitchen engineered with stainless 304 cutlery trays, corner magic-pullouts, and steam-resistant matte acrylic fronts.',
    overview:
      'Built specifically for daily Indian spice cooking and humid monsoon seasons, the Malabar L-Shape maximizes corner storage with smooth pull-out carousels, under-cabinet LED task lighting, and stain-proof surfaces.',
    bulkAdvantage:
      'Flat-packed numbered modules with pre-fitted channels reduce site carpentry time by over 60% for apartment developers.',
    finishes: ['Anti-Fingerprint Matte', 'SS-304 Corner Pullout', 'Under-Cab Task LED', 'Aluminium Sink Base'],
    specsTable: [
      { label: 'Sink Unit Guard', value: 'Anodized Aluminium Waterproof Under-Sink Tray' },
      { label: 'Corner Access', value: '270° Magic Corner / LeMans Pull-Out Mechanism' },
      { label: 'Overhead Lift', value: 'Bi-Fold Hydraulic Soft-Stop Overhead Shutters' },
      { label: 'Finish', value: '1.5mm Scratch & Heat-Resistant Anti-Fingerprint Acrylic' },
    ],
  },
  {
    id: 'periyar-pantry-kitchen',
    title: 'Periyar Tall Pantry & Glass Kitchen',
    category: 'Modular Kitchens',
    categorySlug: 'kitchen',
    badgeTone: 'emerald',
    diagramType: 'kitchen-pantry',
    series: 'Atelier Glass',
    dimensions: '3300 × 2600 × 600 mm',
    variants: ['Single Wall + Tall Pantry', 'Double Galley Kitchen', 'Show Kitchen + Wet Zone'],
    moq: '1 Kitchen · Bulk (6+)',
    leadTime: '14 – 21 Days',
    warranty: '10-Year Carcass & Profile Warranty',
    image: commercialImg,
    swatches: [
      { name: 'Smoked Fluted Glass', hex: '#3E4648' },
      { name: 'Espresso Timber', hex: '#36281F' },
      { name: 'Champagne Frame', hex: '#C59B5F' },
    ],
    excerpt:
      'Full-height floor-to-ceiling tall pantry unit with slimline fluted glass crockery display, built-in oven tower, and pull-out larder racks.',
    overview:
      'Ideal for open-plan homes separating a sleek dry show-kitchen from a heavy-duty wet kitchen, combining sensor-lit fluted glass crockery bays with high-capacity 6-tier tall larder pull-outs.',
    bulkAdvantage:
      'Modular tall-tower units pair seamlessly with our Living & Hall consoles for unified open-concept home interiors.',
    finishes: ['5mm Toughened Fluted Glass', '6-Tier Tall Larder', 'Built-In Oven Tower', 'Sensor Interior LED'],
    specsTable: [
      { label: 'Pantry Mechanism', value: '120 kg Load-Rated Soft-Close Tall Larder Pull-Out' },
      { label: 'Crockery Bay', value: '22mm Anodized Frame with 5mm Toughened Fluted Glass' },
      { label: 'Appliance Tower', value: 'Ventilated Cutouts for Built-In Oven & Microwave' },
      { label: 'Skirting', value: '100mm Clip-On Waterproof Brushed Aluminum Plinth' },
    ],
  },
  {
    id: 'ashtamudi-living-hall',
    title: 'Ashtamudi Living Hall & Console Wall',
    category: 'Living & Hall',
    categorySlug: 'hall',
    badgeTone: 'vermilion',
    diagramType: 'hall-living',
    series: 'Signature Hall',
    dimensions: '3600 × 2750 × 450 mm',
    variants: ['3000 mm Hall Wall', '3600 mm Master Living', 'Full Hall + Seating Package'],
    moq: '1 System · Builder Bulk',
    leadTime: '10 – 16 Days',
    warranty: '5-Year Joinery & Finish Warranty',
    image: heroLivingImg,
    swatches: [
      { name: 'Honed Travertine', hex: '#E0D6C6' },
      { name: 'Seasoned White Oak', hex: '#B99166' },
      { name: 'Warm Bouclé Linen', hex: '#EFECE5' },
    ],
    excerpt:
      'Architectural living hall feature wall with travertine-clad plinth, concealed wire-chase TV console, and warm indirect perimeter cove lighting.',
    overview:
      'Crafted to anchor sunlit Kerala living halls without visual clutter, the Ashtamudi system hides all AV cabling behind removable timber and stone cladding panels while providing deep push-to-open console drawers.',
    bulkAdvantage:
      'Standardized modular back-panels allow fast 1-day site mounting in luxury apartments and gated villa handovers.',
    finishes: ['Honed Travertine Cladding', 'Push-to-Open Console', 'Concealed Cable Chase', '2700K Cove Glow'],
    specsTable: [
      { label: 'Wall Paneling', value: '18mm BWP Core with Natural Veneer / Stone Cladding' },
      { label: 'Console Hardware', value: 'Hettich/Blum Push-to-Open Concealed Drawer Runners' },
      { label: 'Cable Routing', value: 'Removable Magnetic Access Raceway for HDMI & Power' },
      { label: 'Lighting Prep', value: 'Recessed Aluminum Profile Channel for Warm LED Strip' },
    ],
  },
  {
    id: 'travancore-foyer-hall',
    title: 'Travancore Arched Hall & Dining Crockery',
    category: 'Living & Hall',
    categorySlug: 'hall',
    badgeTone: 'vermilion',
    diagramType: 'hall-foyer',
    series: 'Heritage Modern',
    dimensions: '2700 × 2500 × 420 mm',
    variants: ['Single Arch Niche (1200 mm)', 'Twin Arch Hall Unit (2700 mm)', 'Foyer + Bench Set'],
    moq: '1 System · Bulk (6+)',
    leadTime: '12 – 18 Days',
    warranty: '5-Year Structural & Finish Warranty',
    image: hospitalityImg,
    swatches: [
      { name: 'Limewash Alabaster', hex: '#EAE4DA' },
      { name: 'Saddle Leather & Teak', hex: '#9A5A36' },
      { name: 'Travertine Ledge', hex: '#DDD3C2' },
    ],
    excerpt:
      'Sculpted arched hall display niches with concealed push-latch credenza storage, backlit art ledges, and foyer welcome bench.',
    overview:
      'Inspired by serene tropical architecture, the Travancore hall system softens formal living and dining transitions with curved archways, floating display shelves, and generous linen and crockery storage below.',
    bulkAdvantage:
      'Pre-fabricated CNC arch ribs eliminate tricky on-site gypsum curves and guarantee crisp symmetry across villa units.',
    finishes: ['CNC Arched Niches', 'Backlit Display Ledge', 'Travertine Credenza Top', 'Concealed Hinges'],
    specsTable: [
      { label: 'Arch Construction', value: 'CNC-Milled Moisture-Resistant MDF & BWP Rib Frame' },
      { label: 'Credenza Top', value: '18mm Sealed Travertine / Matte Quartz Ledge' },
      { label: 'Illumination', value: 'Concealed Warm 3000K Arch Crown LED Diffuser' },
      { label: 'Mounting', value: 'Flush Floor Plinth with Levelling Jack Feet' },
    ],
  },
  {
    id: 'kuttanad-media-wall',
    title: 'Kuttanad Fluted Hall Paneling & Bar Bay',
    category: 'Living & Hall',
    categorySlug: 'hall',
    badgeTone: 'vermilion',
    diagramType: 'hall-media',
    series: 'Atelier Timber',
    dimensions: '3200 × 2700 × 450 mm',
    variants: ['Media Wall Only (2400 mm)', 'Media + Bar Cabinet (3200 mm)', 'Double-Height Hall'],
    moq: '1 System · Bulk (6+)',
    leadTime: '10 – 16 Days',
    warranty: '5-Year Timber & Hardware Warranty',
    image: partitionDividerImg,
    swatches: [
      { name: 'Burma Teak Fluted', hex: '#7D4E31' },
      { name: 'Matte Black Aluminum', hex: '#1E242B' },
      { name: 'Reeded Glass Bay', hex: '#DCE3E5' },
    ],
    excerpt:
      'Full-height acoustic vertical Burma teak wall slats paired with a smoked reeded-glass display cabinet and floating media credenza.',
    overview:
      'Engineered to reduce echo in high-ceiling Kerala living halls while showcasing sculptural timber rhythm, the Kuttanad pairs acoustic felt-backed teak slats with a lockable reeded-glass showcase bay.',
    bulkAdvantage:
      'Interlocking tongue-and-groove slat panels mount cleanly onto dry plaster walls in hours.',
    finishes: ['Acoustic Felt-Backed Slats', 'Reeded Glass Showcase', 'Floating Credenza', 'Matte PU Seal'],
    specsTable: [
      { label: 'Acoustic Backing', value: '9mm High-Density Acoustic Felt Behind Teak Battens' },
      { label: 'Display Shutter', value: '5mm Toughened Reeded Glass in Slim Matte Frame' },
      { label: 'TV Console Load', value: 'Heavy-Duty Wall Cleats Rated for 85" Displays' },
      { label: 'Finish Tone', value: 'UV-Stabilized Matte Polyurethane Clear Coat' },
    ],
  },
  {
    id: 'vembanad-fluted-wardrobe',
    title: 'Vembanad Fluted Bedroom Suite & Wardrobe',
    category: 'Bedroom Systems',
    categorySlug: 'bedroom',
    badgeTone: 'champagne',
    diagramType: 'bedroom-wardrobe',
    series: 'Signature Suite',
    dimensions: '2400 × 2700 × 600 mm',
    variants: ['2-Bay Sliding (1800 mm)', '3-Bay Master Wall (2400 mm)', 'Full Suite + Bed (Custom)'],
    moq: '1 Suite · Bulk (10+)',
    leadTime: '10 – 18 Days',
    warranty: '5-Year Track & Core Warranty',
    image: bedroomSuiteImg,
    swatches: [
      { name: 'Fluted Burma Teak', hex: '#73482B' },
      { name: 'Brushed Brass Pulls', hex: '#C59B5F' },
      { name: 'Warm Sand Linen', hex: '#E6DDD0' },
    ],
    excerpt:
      'Floor-to-ceiling vertical fluted teak wardrobe paired with recessed brass pulls, warm cove illumination, and a sculpted walnut headboard bay.',
    overview:
      'Engineered as a complete architectural sanctuary for master bedrooms and coastal villa developments, the Vembanad system unifies full-height fluted wardrobes with moisture-sealed BWP interiors and silent soft-close tracks.',
    bulkAdvantage:
      'Modular bay sizing with uniform hardware kits makes this our flagship package for villa developers, apartment towers, and resort suites.',
    finishes: ['Fluted Burma Teak', 'Recessed Brass Pulls', 'BWP Marine Core', 'Soft-Close Tracks'],
    specsTable: [
      { label: 'Core Substrate', value: '18mm BWP Marine-Grade / High-Density Fiber Core' },
      { label: 'Door Hardware', value: 'Heavy-Duty Silent Soft-Close Aluminum & Brass Pulls' },
      { label: 'Internal Layout', value: 'Twin Hanging Bays, Locker Drawer & Linen Shelving' },
      { label: 'Climate Treatment', value: '2mm PUR Zero-Joint Anti-Humidity Edge Sealing' },
    ],
  },
  {
    id: 'malabar-platform-bedroom',
    title: 'Malabar Walnut Platform Bed & Wall Paneling',
    category: 'Bedroom Systems',
    categorySlug: 'bedroom',
    badgeTone: 'champagne',
    diagramType: 'bedroom-platform',
    series: 'Contemporary Line',
    dimensions: '2150 × 2050 × 1050 mm',
    variants: ['Queen Suite (1600 mm)', 'King Master (1800 mm)', 'King + Acoustic Wall Bay'],
    moq: '1 Set · Bulk (12+)',
    leadTime: '8 – 15 Days',
    warranty: '5-Year Joinery & Frame Warranty',
    image: bedroomSuiteImg,
    swatches: [
      { name: 'Seasoned Walnut', hex: '#5D3D2A' },
      { name: 'Oatmeal Bouclé', hex: '#E7E1D6' },
      { name: 'Matte Espresso', hex: '#231D18' },
    ],
    excerpt:
      'Architectural curved-corner walnut headboard with integrated floating nightstands, concealed switchboard routing, and hydraulic storage base.',
    overview:
      'Designed for uncluttered coastal living, the Malabar bed system wraps around the sleeping zone with solid timber joinery, soft-close cantilevered bedside drawers, and breathable slatted mattress support.',
    bulkAdvantage:
      'Pre-routed electrical cutouts and knockdown joinery speed up multi-floor apartment installation across Kerala.',
    finishes: ['Curved Walnut Headboard', 'Floating Nightstands', 'Hydraulic Lift Base', 'Matte PU Coat'],
    specsTable: [
      { label: 'Timber Grade', value: 'Kiln-Seasoned Hardwood & Natural Walnut Veneer' },
      { label: 'Storage Mechanism', value: 'Dual Gas-Strut Hydraulic Under-Bed Compartment' },
      { label: 'Bedside Integration', value: 'Pre-Routed Switchboard & Reading Sconce Channels' },
      { label: 'Finish Sealant', value: '3-Layer Anti-Scratch Matte Polyurethane' },
    ],
  },
  {
    id: 'periyar-walkin-dressing',
    title: 'Periyar Walk-In Closet & Vanity Bay',
    category: 'Bedroom Systems',
    categorySlug: 'bedroom',
    badgeTone: 'champagne',
    diagramType: 'bedroom-walkin',
    series: 'Atelier Glass',
    dimensions: '2700 × 2400 × 600 mm',
    variants: ['Linear Walk-In (2400 mm)', 'L-Corner Dressing Bay', 'Island + Vanity Combo'],
    moq: '1 System · Bulk (8+)',
    leadTime: '12 – 20 Days',
    warranty: '5-Year Structural & Glass Warranty',
    image: hospitalityImg,
    swatches: [
      { name: 'Smoked Bronze Glass', hex: '#4B3E36' },
      { name: 'Champagne Anodized', hex: '#C59B5F' },
      { name: 'Alabaster Matte', hex: '#EFECE6' },
    ],
    excerpt:
      'Tinted glass wardrobe shutters, velvet jewelry organizer drawers, overhead loft bays, and a copper-free HD mirror vanity corner.',
    overview:
      'Built for contemporary dressing rooms demanding effortless visibility and dust protection, the Periyar pairs smoked bronze glass shutters with motion-lit hanging rails and bespoke vanity storage.',
    bulkAdvantage:
      'Modular loft-separate construction simplifies elevator hoisting for luxury apartment and hospitality projects.',
    finishes: ['5mm Toughened Bronze Glass', 'Motion Sensor LED', 'Velvet Watch Trays', 'Overhead Loft Bay'],
    specsTable: [
      { label: 'Glass Spec', value: '5mm Toughened Smoked / Fluted Glass in Aluminum Frame' },
      { label: 'Mirror Bay', value: '5mm Copper-Free HD Mirror with 3000K Warm Halo' },
      { label: 'Accessories', value: 'Pull-Out Trouser Rack & Partitioned Jewelry Tray' },
      { label: 'Edge Sealing', value: '2mm Moisture-Proof PUR Banding' },
    ],
  },
  {
    id: 'ashtamudi-floating-stair',
    title: 'Ashtamudi Cantilevered Timber Stair',
    category: 'Architectural Stairs',
    categorySlug: 'stair',
    badgeTone: 'vermilion',
    diagramType: 'stair-cantilever',
    series: 'Signature Engineering',
    dimensions: '1050 × 300 × 50 mm / Tread',
    variants: ['Straight Flight (14–18 Steps)', 'Quarter-Turn Landing', 'Double-Height Feature'],
    moq: '1 Flight · Builder Packages',
    leadTime: '14 – 24 Days',
    warranty: '10-Year Structural Spine Warranty',
    image: stairFeatureImg,
    swatches: [
      { name: 'Solid Burma Teak', hex: '#7D4E31' },
      { name: 'Brushed Brass Rail', hex: '#C59B5F' },
      { name: 'Ultra-Clear Glass', hex: '#DCE6E4' },
    ],
    excerpt:
      'Concealed wall-anchored structural steel spine clad in 50mm solid Burma teak treads with 12mm frameless toughened glass and brass handrail.',
    overview:
      'Our signature architectural centerpiece for duplex homes and modern Kerala villas. Each solid timber tread cantilevers cleanly from a concealed steel stringer inside the wall, keeping sightlines completely open.',
    bulkAdvantage:
      'Pre-engineered modular steel brackets and CNC-slotted timber treads ensure uniform rise/run geometry across multi-villa projects.',
    finishes: ['50mm Solid Burma Teak', '12mm Toughened Glass', 'Brushed Brass Handrail', 'Anti-Slip Micro Groove'],
    specsTable: [
      { label: 'Internal Structure', value: 'Concealed Laser-Cut MS Cantilever Spine & Wall Plates' },
      { label: 'Tread Specification', value: '50mm Kiln-Seasoned Solid Burma Teak / White Oak' },
      { label: 'Balustrade', value: '12mm Toughened Low-Iron Glass with Brass Cap Rail' },
      { label: 'Load Rating', value: 'Tested to 250 kg Point Load per Floating Tread' },
    ],
  },
  {
    id: 'travancore-stringer-stair',
    title: 'Travancore Dual-Stringer Feature Stair',
    category: 'Architectural Stairs',
    categorySlug: 'stair',
    badgeTone: 'vermilion',
    diagramType: 'stair-stringer',
    series: 'Atelier Steel & Timber',
    dimensions: '1100 mm Width · Custom Rise',
    variants: ['Open-Riser Straight', 'U-Turn Mid-Landing', 'Under-Stair Storage Bay'],
    moq: '1 Flight · Builder Packages',
    leadTime: '14 – 21 Days',
    warranty: '10-Year Structural Frame Warranty',
    image: stairFeatureImg,
    swatches: [
      { name: 'Smoked Walnut Tread', hex: '#4E3527' },
      { name: 'Matte Charcoal Steel', hex: '#1F1E1C' },
      { name: 'Warm Natural Oak', hex: '#B78C61' },
    ],
    excerpt:
      'Architectural powder-coated twin steel stringers supporting thick bullnose walnut treads with optional custom under-stair storage cabinetry.',
    overview:
      'Combining industrial structural precision with warm Kerala woodwork, the Travancore stair spans open living halls without needing load-bearing masonry walls—ideal for renovations and double-height foyers.',
    bulkAdvantage:
      'Bolt-together modular stringer sections minimize on-site welding and let builders install stairs cleanly after plastering.',
    finishes: ['Twin Steel Stringers', '45mm Walnut Treads', 'Matte Powder Coat', 'Slim Steel Pickets'],
    specsTable: [
      { label: 'Stringer Frame', value: '10mm CNC-Cut Twin Steel Plate Stringers' },
      { label: 'Tread Finish', value: '45mm Seasoned Hardwood with Matte Anti-Skid PU' },
      { label: 'Railing Options', value: 'Vertical 12mm Square Rods or Toughened Glass' },
      { label: 'Site Installation', value: 'Dry Bolt-Fit System (Zero Heavy Masonry)' },
    ],
  },
  {
    id: 'kuttanad-spiral-stair',
    title: 'Kuttanad Sculptural Spiral & Loft Stair',
    category: 'Architectural Stairs',
    categorySlug: 'stair',
    badgeTone: 'vermilion',
    diagramType: 'stair-spiral',
    series: 'Urban Compact',
    dimensions: '1500 Ø mm · Custom Height',
    variants: ['Compact 1400 mm Ø', 'Master 1650 mm Ø', 'Mezzanine Curved Spine'],
    moq: '1 System · Bulk (4+)',
    leadTime: '14 – 21 Days',
    warranty: '10-Year Core & Weld Warranty',
    image: studioMaterialsImg,
    swatches: [
      { name: 'Honey Burma Teak', hex: '#8F5B38' },
      { name: 'Obsidian Matte Steel', hex: '#1A1816' },
      { name: 'Burnished Bronze', hex: '#8A633A' },
    ],
    excerpt:
      'Space-saving helical central column staircase with fanned hardwood treads and curved continuous brass-accent handrail.',
    overview:
      'Engineered for penthouse mezzanines, compact urban duplexes, and boutique studio lofts where floor footprint is precious, the Kuttanad delivers sculptural presence inside a 1.5-meter diameter.',
    bulkAdvantage:
      'Factory pre-assembled center spine and numbered radial treads allow rapid one-day site erection.',
    finishes: ['Helical Steel Spine', 'Radial Solid Treads', 'Continuous Handrail', 'Coastal Epoxy Primer'],
    specsTable: [
      { label: 'Footprint', value: '1400 mm to 1650 mm Clear Diameter' },
      { label: 'Center Column', value: '140mm Seamless Structural Pipe with Flange Anchor' },
      { label: 'Anti-Corrosion', value: 'Zinc-Rich Coastal Epoxy + Matte Textured Topcoat' },
      { label: 'Tread Geometry', value: '30° Radial Fan with Non-Slip Brass Inlay Strip' },
    ],
  },
  {
    id: 'kollam-fluted-partition',
    title: 'Kollam Fluted Teak & Brass Room Divider',
    category: 'Designer Partitions',
    categorySlug: 'partition',
    badgeTone: 'emerald',
    diagramType: 'partition-louver',
    series: 'Signature Series',
    dimensions: '1800 × 2850 × 75 mm',
    variants: ['Fixed Slat Bay (1200 mm)', 'Rotating Pivot Louvers', 'Teak + Reeded Glass Combo'],
    moq: '1 Bay · Bulk (8+)',
    leadTime: '7 – 14 Days',
    warranty: '5-Year Timber & Pivot Warranty',
    image: partitionDividerImg,
    swatches: [
      { name: 'Burma Teak Louver', hex: '#7D4E31' },
      { name: 'Brushed Brass Pivot', hex: '#C59B5F' },
      { name: 'Matte Black Frame', hex: '#1C1917' },
    ],
    excerpt:
      'Floor-to-ceiling vertical timber louver partition with concealed brass pivot hardware that filters daylight between living and dining zones.',
    overview:
      'An architectural favorite in open-plan Kerala homes, the Kollam divider creates visual privacy without blocking cross-ventilation or natural light. Choose fixed architectural blades or 360° rotatable louvers.',
    bulkAdvantage:
      'Telescopic top-and-bottom anchor shoes accommodate site ceiling tolerances up to ±15mm without messy wall chasing.',
    finishes: ['Solid Burma Teak Blades', 'Concealed Brass Pivots', 'Telescopic Ceiling Track', 'Matte PU Seal'],
    specsTable: [
      { label: 'Blade Section', value: '75 × 38 mm Kiln-Seasoned Teak / Engineered Core' },
      { label: 'Pivot Mechanism', value: 'Heavy-Duty Concealed Brass & SS Top/Bottom Pins' },
      { label: 'Height Span', value: 'Custom Cut from 2400 mm up to 3600 mm' },
      { label: 'Ventilation', value: 'Allows Cross-Breeze & Daylight Flow Across Rooms' },
    ],
  },
  {
    id: 'kayal-reeded-glass-partition',
    title: 'Kayal Slimline Steel & Reeded Glass Partition',
    category: 'Designer Partitions',
    categorySlug: 'partition',
    badgeTone: 'emerald',
    diagramType: 'partition-glass',
    series: 'Atelier Glass',
    dimensions: '2400 × 2750 × 40 mm',
    variants: ['Fixed Grid Wall', 'Soft-Close Sliding Door', 'Bi-Fold Acoustic Bay'],
    moq: '1 Bay · Bulk (6+)',
    leadTime: '10 – 16 Days',
    warranty: '5-Year Frame & Roller Warranty',
    image: commercialImg,
    swatches: [
      { name: 'Anodized Charcoal', hex: '#1F1E1C' },
      { name: 'Fluted Reeded Glass', hex: '#DCE1DF' },
      { name: 'Champagne Bronze', hex: '#B8925A' },
    ],
    excerpt:
      'Ultra-slim 22mm architectural aluminum grid framing 8mm vertical reeded glass with soft-close overhead sliding tracks for kitchens, halls, and studios.',
    overview:
      'Delivering acoustic and cooking-aroma separation between kitchens and air-conditioned dining halls while preserving luminous daylight, the Kayal partition glides effortlessly on concealed ceiling dampers.',
    bulkAdvantage:
      'Precision-mitred corner brackets and pre-glazed modular frames deliver fast, clean installation in occupied homes and commercial fit-outs.',
    finishes: ['22mm Slimline Profile', '8mm Fluted Toughened Glass', 'Soft-Close Damper', 'Brass Pull Handle'],
    specsTable: [
      { label: 'Frame Profile', value: '22 × 40 mm Powder-Coated / Anodized Aluminum' },
      { label: 'Glazing Spec', value: '8mm Toughened Vertical Reeded / Clear Acoustic Glass' },
      { label: 'Track Option', value: 'Zero-Threshold Overhead Soft-Close Sliding Track' },
      { label: 'Sound Reduction', value: 'Perimeter EPDM Acoustic Brush Seals' },
    ],
  },
  {
    id: 'alleppey-jaali-partition',
    title: 'Alleppey CNC Timber & Cane Privacy Screen',
    category: 'Designer Partitions',
    categorySlug: 'partition',
    badgeTone: 'emerald',
    diagramType: 'partition-jaali',
    series: 'Heritage Craft',
    dimensions: '1200 × 2450 × 45 mm',
    variants: ['Foyer Screen (900 mm)', 'Pooja / Hall Jaali (1200 mm)', 'Double-Leaf Folding'],
    moq: '1 Screen · Bulk (10+)',
    leadTime: '8 – 14 Days',
    warranty: '5-Year Frame & Core Warranty',
    image: hospitalityImg,
    swatches: [
      { name: 'Natural Cane & Teak', hex: '#B48858' },
      { name: 'Malabar Deep Emerald', hex: '#1B3B36' },
      { name: 'Warm Chalk Lacquer', hex: '#EDE7DC' },
    ],
    excerpt:
      'Precision-milled geometric timber lattice and woven natural rattan panels framed in solid hardwood for hall foyers, pooja corners, and courtyard alcoves.',
    overview:
      'Bridging classic Kerala architectural screening with crisp contemporary proportions, the Alleppey partition softens entryways and shields living-hall corners with rich tactile warmth.',
    bulkAdvantage:
      'Lightweight rigid BWP core framing prevents warping in humid lobbies, resorts, and multi-unit residences.',
    finishes: ['CNC Geometric Lattice', 'Treated Natural Cane', 'Solid Hardwood Frame', 'Anti-Warp BWP Core'],
    specsTable: [
      { label: 'Inlay Options', value: '18mm CNC Fluted BWP Lattice or Woven Natural Rattan' },
      { label: 'Outer Stile', value: '45 × 65 mm Seasoned Hardwood Perimeter Frame' },
      { label: 'Mounting', value: 'Concealed Floor-to-Ceiling Pins or Freestanding Plinth' },
      { label: 'Moisture Guard', value: 'Fungus-Treated Cane & Double-Sealed Lacquer' },
    ],
  },
];

export const BULK_TIERS = [
  {
    id: 'home',
    min: 1,
    max: 4,
    label: '1 – 4 Systems',
    title: 'Private Residence & Single Orders',
    badge: 'Direct Home',
    accent: 'emerald',
    dispatch: '7 – 14 Days',
    idealFor: 'Individual homes: modular kitchens, hall consoles, bedrooms, stairs & partitions',
    description:
      'Custom-sized modular kitchens, living hall walls, bedroom wardrobes, stairs, or partitions delivered directly across Kollam & Kerala.',
    perks: [
      'Custom finish, stone & glass selection',
      'Site measurement guidance in Kerala',
      'Matched wood tones across rooms',
      'Installed or ready-to-fit handover',
    ],
  },
  {
    id: 'boutique',
    min: 5,
    max: 15,
    label: '5 – 15 Systems',
    title: 'Boutique Villas & Resort Suites',
    badge: 'Project Tier',
    accent: 'champagne',
    dispatch: '10 – 18 Days',
    idealFor: 'Gated villas, boutique resorts & hospitality interiors',
    description:
      'Coordinated kitchen, living hall, bedroom, stair, and partition packages with matched timber grains across every villa.',
    perks: [
      'Volume tier pricing & bundled quotes',
      'Matched Burma teak & BWP batches',
      'Priority fabrication schedule',
      'Protective multi-layer corner crating',
    ],
  },
  {
    id: 'project',
    min: 16,
    max: 40,
    label: '16 – 40 Systems',
    title: 'Builders & Apartment Projects',
    badge: 'Builder Rate',
    accent: 'vermilion',
    dispatch: '14 – 24 Days',
    idealFor: 'Residential apartment towers, duplex developments & turnkey contractors',
    description:
      'Standardized modular kitchen, living hall console, bedroom wardrobe, and foyer partition packages engineered for rapid multi-floor installation.',
    perks: [
      'Dedicated trade account manager',
      'Floor-by-floor staggered dispatch',
      'IS:710 waterproof BWP marine cores',
      'Uniform soft-close & brass hardware kits',
    ],
  },
  {
    id: 'wholesale',
    min: 41,
    max: 120,
    label: '40+ Systems',
    title: 'Showrooms & Interior Trade Partners',
    badge: 'Wholesale Partner',
    accent: 'obsidian',
    dispatch: 'Priority Trade Line',
    idealFor: 'Interior contractors, architectural studios & regional stockists',
    description:
      'High-margin wholesale trading supply for modular kitchens, hall paneling, partitions, staircases, and bedroom systems across South India.',
    perks: [
      'Best-in-market wholesale rate structure',
      'Fast-moving profiles stocked year-round',
      'Custom finish & glass combinations',
      'Dedicated logistics from Karunagappally',
    ],
  },
];

export const MATERIAL_PALETTES = [
  {
    id: 'burma-teak-brass',
    name: 'Burma Teak & Quartz',
    subtitle: 'Architectural warmth with coastal longevity',
    notes:
      'Rooted in Kerala’s tropical modernism, pairing kiln-seasoned fluted Burma teak with Taj Mahal quartz islands and brushed brass hardware.',
    idealFor: 'Modular Kitchens · Living Halls · Bedroom Suites',
    pairedProduct: 'Vembanad Fluted Island Kitchen',
    pairedProductId: 'vembanad-fluted-kitchen',
    swatches: [
      { name: 'Seasoned Burma Teak', origin: 'Kiln-Dried Grade A', color: '#73482B' },
      { name: 'Burnished Brass', origin: 'Brushed Anodized', color: '#C59B5F' },
      { name: 'Taj Mahal Quartz', origin: 'Non-Porous 20mm Stone', color: '#E8E0D4' },
      { name: 'Malabar Deep Emerald', origin: 'Anti-Fingerprint Matte', color: '#1B3B36' },
    ],
  },
  {
    id: 'walnut-reeded-glass',
    name: 'Smoked Walnut & Reeded Glass',
    subtitle: 'Luminous transparency with crisp matte framing',
    notes:
      'Rich smoked walnut joinery contrasted against 22mm matte-charcoal aluminum framing and vertical fluted acoustic glass.',
    idealFor: 'Hall Media Walls · Kitchen Pantries · Partitions',
    pairedProduct: 'Kayal Slimline Steel & Reeded Glass Partition',
    pairedProductId: 'kayal-reeded-glass-partition',
    swatches: [
      { name: 'Smoked Walnut', origin: 'Matte PU Sealant', color: '#4E3527' },
      { name: 'Charcoal Aluminum', origin: 'Powder-Coated Matte', color: '#1F1E1C' },
      { name: 'Fluted Reeded Glass', origin: '8mm Toughened', color: '#D4DCD9' },
      { name: 'Terracotta Clay', origin: 'Warm Accent Tone', color: '#A84A2A' },
    ],
  },
  {
    id: 'oak-cane-limewash',
    name: 'White Oak, Cane & Travertine',
    subtitle: 'Airy sunlit calm for tropical homes',
    notes:
      'Pale natural white oak, treated woven rattan cane, and honed travertine engineered for bright, ventilated Kerala kitchens and halls.',
    idealFor: 'Living & Hall Foyers · CNC Screens · Compact Stairs',
    pairedProduct: 'Ashtamudi Living Hall & Console Wall',
    pairedProductId: 'ashtamudi-living-hall',
    swatches: [
      { name: 'Natural White Oak', origin: 'Textured Timber', color: '#C29B70' },
      { name: 'Woven Natural Cane', origin: 'Fungus-Treated Rattan', color: '#D8BD95' },
      { name: 'Eucalyptus Sage', origin: 'Satin Anti-Scratch', color: '#587A6D' },
      { name: 'Honed Travertine', origin: 'Soft Matte Stone', color: '#EFECE5' },
    ],
  },
];

export const MILESTONES = [
  {
    year: '2018',
    tag: 'Foundation',
    title: 'Founded in Karunagappally, Kerala',
    text: 'Palappallil Agencies began operations supplying modular kitchen cabinetry, living hall woodwork, and custom wardrobes across Kollam.',
  },
  {
    year: '2020',
    tag: 'Engineering',
    title: 'Full-Home Interior Systems Division',
    text: 'Expanded fabrication to integrate waterfall quartz kitchens, acoustic living hall consoles, cantilevered stairs, and architectural partitions.',
  },
  {
    year: '2023',
    tag: 'Standards',
    title: 'IS:710 Marine BWP & Glass Standard',
    text: 'Standardized IS:710 waterproof BWP substrates, kiln-seasoned 50mm teak treads, and toughened reeded glass across all five interior specialties.',
  },
  {
    year: '2026',
    tag: 'Regional Scale',
    title: '1,200+ Homes & Trade Projects',
    text: 'Trusted Kerala partner for modular kitchens, living halls, bedrooms, staircases, and designer partitions in residential and bulk project volumes.',
  },
];

export const CATEGORY_CARE_GUIDES = {
  kitchen: {
    careTitle: 'Kitchen BWP & Quartz Care',
    careText:
      'Wipe anti-fingerprint matte shutters and fluted walnut with a damp microfiber cloth and mild soap. Clean quartz counters after turmeric or oil spills.',
    suitePairId: 'kayal-reeded-glass-partition',
    suitePairLabel: 'Separate dry & wet zones with Kayal Glass Partition',
  },
  hall: {
    careTitle: 'Living Hall Timber & Stone Care',
    careText:
      'Dust fluted acoustic wall slats with a dry soft brush and clean honed travertine ledges using pH-neutral stone cleaner.',
    suitePairId: 'kollam-fluted-partition',
    suitePairLabel: 'Define living & dining with Kollam Fluted Divider',
  },
  bedroom: {
    careTitle: 'Bedroom & BWP Core Care',
    careText:
      'Wipe fluted teak and matte laminates gently with a dry or slightly damp microfiber cloth. Keep sliding wardrobe tracks clear of dust quarterly.',
    suitePairId: 'ashtamudi-living-hall',
    suitePairLabel: 'Match finishes with Ashtamudi Hall Console',
  },
  stair: {
    careTitle: 'Teak Tread & Glass Balustrade Care',
    careText:
      'Clean solid Burma teak treads with a damp cloth and neutral wood soap; wipe 12mm toughened glass rails with ammonia-free cleaner onto a soft cloth.',
    suitePairId: 'kayal-reeded-glass-partition',
    suitePairLabel: 'Coordinate with Kayal Reeded Glass Partition',
  },
  partition: {
    careTitle: 'Louver & Reeded Glass Care',
    careText:
      'Dust vertical timber slats and woven cane inlays with a soft brush; inspect brass pivot pins and overhead sliding dampers once a year.',
    suitePairId: 'vembanad-fluted-kitchen',
    suitePairLabel: 'Match tones with Vembanad Island Kitchen',
  },
};

export const FEATURED_PRODUCT_IDS = [
  'vembanad-fluted-kitchen',
  'ashtamudi-living-hall',
  'vembanad-fluted-wardrobe',
];

export const QUALITY_PILLARS = [
  {
    code: '01',
    title: 'IS:710 Waterproof BWP Cores',
    desc: 'Boiling-water-proof marine substrates paired with 2mm zero-joint PUR edge banding shield kitchens and bedrooms against coastal humidity.',
    tone: 'coral',
  },
  {
    code: '02',
    title: 'Kiln-Seasoned Hardwoods',
    desc: 'Every Burma teak kitchen flute, hall console, stair tread, and partition louver is moisture-checked below 12% RH to prevent warping.',
    tone: 'electric',
  },
  {
    code: '03',
    title: 'Structural Steel & Glass Fit',
    desc: 'Heavy-duty tandem kitchen boxes, 12mm toughened glass, and 22mm slimline aluminum partition frames built to architectural tolerances.',
    tone: 'mint',
  },
  {
    code: '04',
    title: 'Transit-Safe Crate Packing',
    desc: 'Foam-lined corners, moisture-barrier wraps, and numbered modular hardware kits keep both single-home and 40+ unit project freight pristine.',
    tone: 'electric',
  },
];

export const SECTORS_SERVED = [
  {
    title: 'Private Homeowners',
    badge: '1 – 4 Systems',
    desc: 'Complete modular kitchens, living hall consoles, bedroom suites, stairs, and partitions crafted and installed across Kerala.',
  },
  {
    title: 'Builders & Villa Developers',
    badge: '16 – 40+ Units',
    desc: 'Standardized kitchen carcasses, living hall paneling, bedroom wardrobes, and stair packages with floor-by-floor dispatch.',
  },
  {
    title: 'Architects & Designers',
    badge: 'Trade Specification',
    desc: 'Custom CAD elevations, quartz & teak swatch kits, and exact site-dimension fabrication for residential and commercial studios.',
  },
  {
    title: 'Resorts & Boutique Stays',
    badge: '5 – 20 Suites',
    desc: 'Coastal-humidity resistant kitchens, sunlit lounge walls, sculptural lobby stairs, and acoustic dividers built for high guest traffic.',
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
    title: 'Share Floor Plan or Sizes',
    text: 'Choose kitchen layouts, hall consoles, bedroom suites, stairs, or partitions along with rough dimensions and site location.',
    duration: 'Same-Day Response',
  },
  {
    phase: '02',
    title: '3D Layout & Finish Sign-Off',
    text: 'Receive itemized trade pricing, elevation drawings, BWP, quartz & timber swatch kits, and confirmed dispatch timelines within 24 hours.',
    duration: '24h Quotation',
  },
  {
    phase: '03',
    title: 'Precision QC & Pre-Fit',
    text: 'Every kitchen module, hall wall rib, wardrobe bay, and partition frame undergoes alignment, PUR edge-band, and hardware checks.',
    duration: 'Multi-Point QC',
  },
  {
    phase: '04',
    title: 'Scheduled Kerala Delivery',
    text: 'Protected dispatch from our Karunagappally hub to homes, villa sites, and interior projects with dedicated installation support.',
    duration: '7 – 24 Days',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Palappallil Agencies delivered 28 modular kitchens and matching living hall consoles for our Kollam apartment project. Every IS:710 BWP carcass and fluted shutter arrived ready to fit on schedule.',
    author: 'Rajesh Nair',
    role: 'Project Director, Coastal Crest Builders — Kollam',
    projectTag: '28-Unit Kitchen & Hall Contract',
    rating: 5,
  },
  {
    quote:
      'The Vembanad fluted island kitchen and Ashtamudi living hall feature wall transformed our client’s Kochi villa. The concealed wire routing and quartz mitre joints were spotless.',
    author: 'Ar. Meenakshi Varma',
    role: 'Principal Architect, Studio Varma — Ernakulam',
    projectTag: 'Villa Kitchen, Hall & Stair',
    rating: 5,
  },
  {
    quote:
      'Our fluted island kitchen, living hall TV console, and bedroom wardrobe from Palappallil Agencies gave our Karunagappally home a cohesive, bright modern finish at direct pricing.',
    author: 'Anitha & Suresh Menon',
    role: 'Homeowners — Karunagappally, Kerala',
    projectTag: 'Full Home Interior Order',
    rating: 5,
  },
];

export const FAQS = [
  {
    category: 'Kitchens',
    q: 'What core material do you use for modular kitchens in coastal Kerala?',
    a: 'All modular kitchens are built with 18mm IS:710 marine-grade waterproof BWP plywood carcasses, anodized aluminum sink-base trays, and 2mm zero-joint PUR edge banding to withstand coastal monsoon humidity.',
  },
  {
    category: 'Living & Hall',
    q: 'Do your living hall TV walls and consoles conceal electrical wiring?',
    a: 'Yes. Our Ashtamudi and Kuttanad hall systems include removable magnetic access raceways behind the timber and stone cladding so all TV, soundbar, and router cables stay completely hidden.',
  },
  {
    category: 'Staircases',
    q: 'Can you fabricate staircases to match our existing site wall and ceiling height?',
    a: 'Yes. Every Ashtamudi, Travancore, and Kuttanad staircase is fabricated to your exact floor-to-floor height, opening width, and landing configuration with full shop drawings before production.',
  },
  {
    category: 'Partitions',
    q: 'Do your kitchen and hall partitions require heavy civil work on finished floors?',
    a: 'No. Our Kollam fluted dividers and Kayal slimline glass partitions use precision top-and-bottom anchor shoes or overhead soft-close tracks that install cleanly over finished tile or travertine.',
  },
  {
    category: 'Bulk Orders',
    q: 'Do you supply both single residences and bulk builder or architect projects?',
    a: 'Yes. Homeowners can order a single kitchen, hall unit, bedroom suite, stair, or partition, while builders, resorts, and interior studios receive tiered volume pricing starting from 5+ and 10+ systems.',
  },
];
