/**
 * SINGLE EASY-TO-EDIT DATA FILE
 * Customize your business name, phone, address, license numbers, social links,
 * services, plans, projects, plants, blog posts, and required notices here.
 */

export const IMAGES = {
  heroLawn: '/src/assets/images/hero_modern_lawn_1797618292438.jpg',
  heroPatio: '/src/assets/images/hero_hardscape_patio_1797618292284.jpg',
  heroWalkway: '/src/assets/images/hero_stone_walkway_1797618293435.jpg',
  designCrew: '/src/assets/images/service_design_crew_1797618293616.jpg',
  beforeYard: '/src/assets/images/project_before_yard_1797618295331.jpg',
  afterYard: '/src/assets/images/project_after_yard_1797618293989.jpg',
} as const;

export const SITE_CONFIG = {
  businessName: 'Alder & Stone Landscapes',
  shortName: 'Alder & Stone',
  businessType: 'full-service' as 'lawn' | 'design' | 'hardscape' | 'full-service',
  tagline: "Outdoor Spaces You'll Love Coming Home To.",
  cityState: 'Austin, TX',
  serviceAreaSummary: 'Austin, TX and surrounding Central Texas communities',
  phoneDisplay: '(512) 555-0194',
  phoneHref: 'tel:+15125550194',
  smsHref: 'sms:+15125550194',
  email: 'hello@alderandstonelandscapes.com',
  emailHref: 'mailto:hello@alderandstonelandscapes.com',
  address: '4820 Burnet Rd, Suite 120, Austin, TX 78756',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=4820+Burnet+Rd+Suite+120+Austin+TX+78756',
  hours: 'Mon–Sat 7:00 AM – 6:00 PM',
  hoursShort: 'Mon–Sat 7am–6pm',
  sundayHours: 'Sunday: Closed',
  licenseNumber: 'TXLI-48291',
  licenseLabel: 'Licensed, Insured and Bonded',
  applicatorLicense: 'TDA-094821',
  yearsInBusiness: 16,
  foundedYear: 2010,
  stats: [
    { label: 'Projects Completed', value: 1420, suffix: '+' },
    { label: 'Lawns Maintained Weekly', value: 380, suffix: '+' },
    { label: '5-Star Reviews', value: 640, suffix: '+' },
    { label: 'Years in Business', value: 16, suffix: '' },
  ],
  notices: {
    pricing: 'Final pricing is confirmed after an on-site estimate. Prices shown are starting estimates only.',
    weatherWarranty:
      'Services may be rescheduled due to weather. Plant warranties apply to plants installed by us when watering and care instructions are followed.',
    call811: 'Please call 811 before any digging project. Our team handles utility locating for installation work.',
    formPrivacy: 'Please do not include sensitive personal information in this form.',
  },
  socialLinks: [
    { name: 'Facebook', url: 'https://www.facebook.com/alderandstonelandscapes' },
    { name: 'Instagram', url: 'https://www.instagram.com/alderandstonelandscapes' },
    { name: 'Pinterest', url: 'https://www.pinterest.com/alderandstonelandscapes' },
    { name: 'YouTube', url: 'https://www.youtube.com/@alderandstonelandscapes' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@alderandstonelandscapes' },
    { name: 'Google Business', url: 'https://www.google.com/maps/search/?api=1&query=Alder+and+Stone+Landscapes+Austin+TX' },
    { name: 'Yelp', url: 'https://www.yelp.com/biz/alder-and-stone-landscapes-austin' },
    { name: 'Nextdoor', url: 'https://nextdoor.com/pages/alder-and-stone-landscapes-austin-tx/' },
  ],
};

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: IMAGES.heroLawn,
    alt: 'Lush manicured suburban lawn with white hydrangeas and limestone patio in morning light',
    kicker: 'Full-Service Landscaping in Austin, TX',
    headline: "Outdoor Spaces You'll Love Coming Home To.",
    subtext:
      'From weekly lawn care to complete backyard design-build renovations, our licensed local crews keep your property healthy, tidy, and built to last.',
  },
  {
    id: 'slide-2',
    image: IMAGES.heroPatio,
    alt: 'Travertine paver patio with cedar pergola, outdoor kitchen, fire pit, and dusk LED lighting',
    kicker: 'Custom Hardscaping & Outdoor Living',
    headline: 'Patios, Fire Pits & Kitchens Crafted for Evenings Outdoors.',
    subtext:
      'Natural limestone, interlocking pavers, cedar pergolas, and warm architectural lighting engineered for Texas weather and year-round gathering.',
  },
  {
    id: 'slide-3',
    image: IMAGES.heroWalkway,
    alt: 'Curved natural flagstone walkway bordered by lavender and drought-tolerant garden beds',
    kicker: 'Native Design & Garden Care',
    headline: 'Water-Smart Gardens That Thrive Through Every Season.',
    subtext:
      'Thoughtfully layered perennials, native grasses, drip irrigation, and crisp stone walkways tailored to your sun exposure and soil.',
  },
];

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Maintenance' | 'Design & Build' | 'Hardscaping' | 'Specialty';
  summary: string;
  description: string;
  image: string;
  startingPrice: string;
  bestSeason: string;
  timeline: string;
  included: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'lawn-mowing-maintenance',
    title: 'Lawn Mowing and Maintenance',
    shortTitle: 'Lawn Mowing',
    category: 'Maintenance',
    summary: 'Reliable weekly and bi-weekly mowing, crisp edging, string trimming, and hard-surface blow-off.',
    description:
      'Our uniformed crews arrive on the same scheduled day each week with sharpened commercial blades, adjusting mowing height by turf variety and season so your grass grows thicker and more drought-resistant.',
    image: IMAGES.heroLawn,
    startingPrice: 'From $55 / visit',
    bestSeason: 'Spring through Fall',
    timeline: 'Ongoing (30–60 min per visit)',
    included: [
      'Precision striping with sharpened rotary blades',
      'Concrete sidewalk, driveway, and curb edging',
      'String trimming around beds, fences, and trees',
      'Thorough blow-off of patios, walkways, and porches',
      'Gate closure verification & visit confirmation note',
    ],
    process: [
      { step: 'Walkthrough & Turf Sizing', detail: 'We measure lawn sq ft, note gates/pets, and confirm grass type.' },
      { step: 'Consistent Weekly Route', detail: 'Same day each week with weather alerts if rain pushes service.' },
      { step: 'Seasonal Height Adjustments', detail: 'Higher decks in peak summer heat to protect root moisture.' },
    ],
    faqs: [
      { q: 'Do I need to be home during mowing?', a: 'No. Just leave side gates unlocked and pets indoors on your scheduled service day.' },
      { q: 'What happens if it rains?', a: 'We pause wet mowing to avoid rutting your turf and reschedule automatically for the next dry day.' },
    ],
  },
  {
    slug: 'landscape-design',
    title: 'Landscape Design',
    shortTitle: 'Landscape Design',
    category: 'Design & Build',
    summary: '2D scaled master plans, 3D backyard renderings, plant palettes, and phased build budgets.',
    description:
      'Before moving a single shovel, our lead designers map sun/shade arcs, drainage slopes, existing trees, and how your family wants to use every corner of the yard.',
    image: IMAGES.designCrew,
    startingPrice: 'From $750 / concept plan',
    bestSeason: 'Year-round (best booked 4–8 weeks before planting)',
    timeline: '2–4 weeks from site visit to final plans',
    included: [
      'On-site consultation, measurements, and soil check',
      'Scaled CAD layout with hardscape and bed geometry',
      'Curated native & adapted plant schedule with mature sizes',
      'Lighting, irrigation zone, and drainage recommendations',
      'Itemized installation proposal with phased options',
    ],
    process: [
      { step: 'Discovery Walk', detail: 'We discuss style goals, pets, entertaining needs, and target budget.' },
      { step: 'Concept Review', detail: 'Review layout sketches, material samples, and plant photos together.' },
      { step: 'Final Build Plan', detail: 'Receive permit-ready plans and a fixed-scope installation quote.' },
    ],
    faqs: [
      { q: 'Is the design fee credited if you build it?', a: 'Yes — 100% of Concept Plan fees are credited toward full installations over $10,000.' },
      { q: 'Can we phase the build over two seasons?', a: 'Absolutely. We commonly separate hardscaping and lighting from planting phases.' },
    ],
  },
  {
    slug: 'planting-garden-beds',
    title: 'Planting and Garden Beds',
    shortTitle: 'Garden Beds',
    category: 'Design & Build',
    summary: 'Fresh soil amendments, seasonal color rotations, evergreen foundation beds, and pollinator borders.',
    description:
      'We build layered garden beds that look full in every season using locally grown nursery stock suited to Central Texas heat, alkaline soils, and freeze cycles.',
    image: IMAGES.heroWalkway,
    startingPrice: 'From $1,200 / bed refresh',
    bestSeason: 'Spring & Fall',
    timeline: '1–3 days depending on bed size',
    included: [
      'Removal of tired/dead plants and surface weed roots',
      'Compost-rich soil blending and bed shaping',
      'Steel, stone, or natural spade-cut bed edging',
      'Nursery-grade shrubs, perennials, and ornamental grasses',
      'Hardwood mulch top-dressing and initial deep watering',
    ],
    process: [
      { step: 'Site Prep & Soil Check', detail: 'Verify drainage, sun hours, and existing drip lines.' },
      { step: 'Plant Placement Preview', detail: 'We stage plants in beds so you can approve spacing before digging.' },
      { step: 'Install & Care Guide', detail: 'Plant, mulch, water in, and leave a printed watering schedule.' },
    ],
    faqs: [
      { q: 'Are new plants covered by a warranty?', a: 'Yes, plants we install are covered when our watering and care guidelines are followed.' },
      { q: 'Can you choose deer-resistant plants?', a: 'Yes — we specialize in deer-resistant native palettes for Hill Country yards.' },
    ],
  },
  {
    slug: 'hardscaping',
    title: 'Hardscaping: Patios, Walkways & Retaining Walls',
    shortTitle: 'Hardscaping',
    category: 'Hardscaping',
    summary: 'Interlocking paver patios, flagstone walkways, engineered retaining walls, fire pits, and pergolas.',
    description:
      'Our stone masons construct level, well-drained outdoor rooms with compacted crushed-granite bases, polymeric sand joints, and properly reinforced wall footings.',
    image: IMAGES.heroPatio,
    startingPrice: 'From $24 / sq ft',
    bestSeason: 'Fall, Winter & Spring',
    timeline: '1–3 weeks for patios and walls',
    included: [
      '811 utility locate coordination prior to excavation',
      'Excavation and compacted aggregate base installation',
      'Natural stone, travertine, or architectural concrete pavers',
      'Positive slope grading away from house foundations',
      'Final compaction, edge restraint, and site wash-down',
    ],
    process: [
      { step: 'Engineering & Layout', detail: 'Paint layout outlines on your lawn and confirm grades and stone samples.' },
      { step: 'Base & Masonry Build', detail: 'Excavate, lay geotextile and compacted base, then set stone with tight joints.' },
      { step: 'Finishing & Walkthrough', detail: 'Seal optional stone surfaces and verify drainage before handoff.' },
    ],
    faqs: [
      { q: 'Do I need permits for a patio or retaining wall?', a: 'Walls over 4 feet tall or covered pergolas typically require city permits; we handle filings when needed.' },
      { q: 'How long do paver patios last?', a: 'Properly installed paver bases routinely last 25+ years with minimal joint maintenance.' },
    ],
  },
  {
    slug: 'irrigation-sprinklers',
    title: 'Irrigation and Sprinklers',
    shortTitle: 'Irrigation',
    category: 'Specialty',
    summary: 'Smart Wi-Fi controllers, leak repairs, drip bed conversions, and seasonal water-audit tune-ups.',
    description:
      'Healthy landscapes start with uniform, efficient watering. Our licensed irrigators repair broken heads, eliminate dry spots, and convert spray beds to water-saving subsurface drip.',
    image: IMAGES.afterYard,
    startingPrice: 'From $125 / tune-up',
    bestSeason: 'Spring & Summer',
    timeline: 'Half day for repairs; 2–4 days for full systems',
    included: [
      'Zone-by-zone pressure and coverage inspection',
      'Head alignment, nozzle upgrades, and valve testing',
      'Drip tubing installation inside garden beds',
      'Smart weather-based controller setup & city watering compliance',
      'Backflow prevention and leak diagnostics',
    ],
    process: [
      { step: 'System Audit', detail: 'Run every zone to flag misting, clogs, overspray, and broken lines.' },
      { step: 'Targeted Repairs', detail: 'Replace faulty valves/heads with commercial-grade components.' },
      { step: 'Schedule Programming', detail: 'Calibrate run times to soil absorption and local drought rules.' },
    ],
    faqs: [
      { q: 'Are you licensed for irrigation in Texas?', a: 'Yes — TXLI-48291 licensed irrigation technicians oversee every installation and backflow check.' },
      { q: 'How much water does drip save?', a: 'Converting flower beds from spray to drip typically cuts bed water use by 30–50%.' },
    ],
  },
  {
    slug: 'tree-shrub-care',
    title: 'Tree and Shrub Care',
    shortTitle: 'Tree & Shrub Care',
    category: 'Maintenance',
    summary: 'Structural pruning, canopy lifting, dormant trimming, deep-root fertilization, and pest monitoring.',
    description:
      'We keep shade trees healthy and ornamental shrubs neatly shaped without harsh shearing, using sanitized blades and season-specific pruning windows to protect against disease.',
    image: IMAGES.heroLawn,
    startingPrice: 'From $195 / visit',
    bestSeason: 'Winter (oaks) & Late Spring',
    timeline: 'Half to full day',
    included: [
      'Selective hand-pruning of flowering and evergreen shrubs',
      'Lower limb elevation over roofs, walks, and driveways',
      'Tool sterilization between oak cuts to prevent oak wilt',
      'Sealing fresh oak wounds immediately',
      'Complete brush haul-away and lawn rake-out',
    ],
    process: [
      { step: 'Health Inspection', detail: 'Check canopy density, rubbing branches, and pest/fungal signs.' },
      { step: 'Seasonal Pruning', detail: 'Remove deadwood and shape shrubs to preserve natural blooms.' },
      { step: 'Cleanup & Haul-Off', detail: 'Chip or haul all clippings so the property looks spotless.' },
    ],
    faqs: [
      { q: 'When is it safe to prune live oaks?', a: 'We prune oaks during the dormant season (typically July–January) and seal every cut immediately.' },
      { q: 'Do you fertilize stressed trees?', a: 'Yes — organic deep-root feeding helps mature trees recover from drought and construction stress.' },
    ],
  },
  {
    slug: 'mulching-cleanups',
    title: 'Mulching and Cleanups',
    shortTitle: 'Mulch & Cleanups',
    category: 'Maintenance',
    summary: 'Hardwood mulch installation, leaf removal, bed weeding, edging, and seasonal reset visits.',
    description:
      'A crisp 2–3 inch layer of double-shredded mulch retains soil moisture, suppresses weeds, and gives your entire property an immediate fresh finish.',
    image: IMAGES.designCrew,
    startingPrice: 'From $320 / cleanup',
    bestSeason: 'Spring & Fall',
    timeline: '1 day',
    included: [
      'Hand-weeding and debris removal from all beds',
      'Crisp re-cutting of bed edges along turf lines',
      '2–3 inch depth double-shredded hardwood or cedar mulch',
      'Full leaf raking, bagging, and haul-away',
      'Driveway and sidewalk pressure rinse or blow-off',
    ],
    process: [
      { step: 'Bed Prep', detail: 'Clear leaves, sticks, and entrenched weeds down to bare soil.' },
      { step: 'Deep Edging', detail: 'Define clean curved borders between lawn and planting beds.' },
      { step: 'Even Mulching', detail: 'Spread mulch evenly while keeping crowns and tree flares clear.' },
    ],
    faqs: [
      { q: 'What mulch types do you offer?', a: 'Black hardwood, natural brown hardwood, aromatic cedar, and fine pine bark mulch.' },
      { q: 'Do you pile mulch against tree trunks?', a: 'Never — we pull mulch back 3–4 inches from trunks to protect root flares from rot.' },
    ],
  },
  {
    slug: 'outdoor-lighting',
    title: 'Outdoor Lighting',
    shortTitle: 'Outdoor Lighting',
    category: 'Hardscaping',
    summary: 'Warm low-voltage LED path lights, tree uplighting, pergola string lighting, and smart dusk timers.',
    description:
      'Extend your outdoor living hours and elevate evening curb appeal with brass-housing low-voltage fixtures carefully aimed to avoid glare into windows or neighboring yards.',
    image: IMAGES.heroPatio,
    startingPrice: 'From $1,650 / starter kit',
    bestSeason: 'Year-round',
    timeline: '1–2 days',
    included: [
      'Solid brass low-voltage LED fixtures (2700K warm white)',
      'Multi-tap stainless steel transformer with astronomical timer',
      'Direct-burial cable tucked neatly beneath turf and mulch',
      'Dusk aiming walkthrough with homeowner',
      'No dark-spot balancing across walkways and stairs',
    ],
    process: [
      { step: 'Nighttime Demo', detail: 'Test beam angles on focal trees, stone walls, and entries.' },
      { step: 'Discreet Wiring', detail: 'Route underground wiring with waterproof silicone splices.' },
      { step: 'Evening Adjustment', detail: 'Return at dusk to fine-tune every fixture angle.' },
    ],
    faqs: [
      { q: 'How much electricity does LED landscape lighting use?', a: 'Most 10–15 fixture residential systems use less electricity than two traditional porch bulbs.' },
      { q: 'Can you add lighting to an existing system?', a: 'Yes, we expand and retrofit older halogen systems to energy-saving warm LEDs.' },
    ],
  },
  {
    slug: 'sod-and-seeding',
    title: 'Sod and Seeding',
    shortTitle: 'Sod & Seeding',
    category: 'Design & Build',
    summary: 'Full turf tear-out, soil grading, farm-fresh sod installation, core aeration, and overseeding.',
    description:
      'Turn patchy bare dirt into thick, uniform turf quickly with fresh-cut pallets of Bermuda, Zoysia, St. Augustine, or shade-tolerant Buffalo grass blends.',
    image: IMAGES.afterYard,
    startingPrice: 'From $2.40 / sq ft',
    bestSeason: 'Spring & Early Fall',
    timeline: '1–2 days',
    included: [
      'Removal of dead turf and invasive weeds',
      'Laser-checked rough grading and screened topsoil blend',
      'Tight-seam staggered farm-fresh sod installation',
      'Heavy rolling for root-to-soil contact',
      '30-day establishment watering checklist',
    ],
    process: [
      { step: 'Soil & Shade Match', detail: 'Pick the ideal grass variety for sun exposure and foot traffic.' },
      { step: 'Grade & Soil Prep', detail: 'Add nutrient-rich topsoil so water drains away from foundations.' },
      { step: 'Lay, Roll & Soak', detail: 'Install same-day cut sod and trigger the first deep soak.' },
    ],
    faqs: [
      { q: 'When can kids and dogs walk on new sod?', a: 'Wait 14–21 days until roots resist lifting gently when tugged.' },
      { q: 'Do you do core aeration and overseeding?', a: 'Yes — aeration relieves compacted clay soil so water and fertilizer reach roots.' },
    ],
  },
  {
    slug: 'snow-removal',
    title: 'Winter Ice & Snow Management',
    shortTitle: 'Snow Removal',
    category: 'Specialty',
    summary: 'Priority ice-melt pretreatment, driveway clearing, walkway shoveling, and commercial lot safety.',
    description:
      'When rare Texas freezes or northern cold fronts hit, our standby crews pretreat walkways and clear ice from residential driveways, HOA entries, and commercial lots.',
    image: IMAGES.beforeYard,
    startingPrice: 'From $140 / dispatch',
    bestSeason: 'Winter (Dec–Feb)',
    timeline: 'Same-day storm response',
    included: [
      'Pet-safe magnesium chloride ice-melt pretreatment',
      'Walkway, ramp, and entry step clearing',
      'Driveway and parking apron scraping',
      'Commercial lot & HOA entrance priority contracts',
      'Post-thaw sweep and residual clean-up',
    ],
    process: [
      { step: 'Freeze Watch Activation', detail: 'Monitor NOAA forecasts 48 hours before freezing rain.' },
      { step: 'Anti-Icing Application', detail: 'Apply pet-friendly brine or granules before bond forms.' },
      { step: 'Follow-Up Inspection', detail: 'Verify clear, safe traction across priority surfaces.' },
    ],
    faqs: [
      { q: 'Is your ice melt safe for concrete and dogs?', a: 'Yes — we use chloride-balanced, pet-friendly ice melt formulated to protect stone and paws.' },
      { q: 'Do you offer seasonal standby agreements?', a: 'Yes, commercial and HOA clients can lock in zero-wait priority response before winter.' },
    ],
  },
];

export const SEASONAL_SERVICES = [
  {
    season: 'Spring Cleanup',
    months: 'Mar – May',
    summary: 'Bed edging, dead-branch pruning, pre-emergent weed control, fresh hardwood mulch, and irrigation start-up.',
    serviceSlug: 'mulching-cleanups',
  },
  {
    season: 'Summer Maintenance',
    months: 'Jun – Aug',
    summary: 'Higher-deck mowing, heat-stress irrigation audits, organic fertilization, and pest/grub monitoring.',
    serviceSlug: 'lawn-mowing-maintenance',
  },
  {
    season: 'Fall Leaf Removal',
    months: 'Sep – Nov',
    summary: 'Full leaf clearing, core aeration, overseeding bare patches, and winterizing perennials and drip lines.',
    serviceSlug: 'sod-and-seeding',
  },
  {
    season: 'Winter Snow & Ice',
    months: 'Dec – Feb',
    summary: 'Dormant oak pruning, winter bed protection, freeze wrap checks, and priority ice-melt dispatch.',
    serviceSlug: 'snow-removal',
  },
];

export interface LawnPlan {
  id: 'basic' | 'plus' | 'premium';
  name: string;
  subtitle: string;
  defaultFrequency: 'Weekly' | 'Bi-Weekly' | 'Monthly';
  baseMonthlyUnder5k: number;
  basePerVisitUnder5k: number;
  recommended?: boolean;
  features: string[];
}

export const LAWN_PLANS: LawnPlan[] = [
  {
    id: 'basic',
    name: 'Basic Mowing',
    subtitle: 'Crisp, dependable lawn maintenance for tidy yards.',
    defaultFrequency: 'Weekly',
    baseMonthlyUnder5k: 210,
    basePerVisitUnder5k: 55,
    features: [
      'Weekly or bi-weekly mowing & striping',
      'Edging along walks, drives & curbs',
      'String trimming around beds & fences',
      'Full hard-surface blow-off',
      'Consistent scheduled service day',
    ],
  },
  {
    id: 'plus',
    name: 'Plus Mowing & Fertilization',
    subtitle: 'Full maintenance plus seasonal feeding and weed defense.',
    defaultFrequency: 'Weekly',
    baseMonthlyUnder5k: 295,
    basePerVisitUnder5k: 74,
    recommended: true,
    features: [
      'Everything in Basic Mowing',
      '5-step seasonal organic-blend fertilization',
      'Spring & fall pre-emergent weed control',
      'Spot broadleaf weed treatments',
      'Mid-summer irrigation coverage check',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Full Care',
    subtitle: 'Complete estate lawn, shrub, and bed stewardship year-round.',
    defaultFrequency: 'Weekly',
    baseMonthlyUnder5k: 445,
    basePerVisitUnder5k: 112,
    features: [
      'Everything in Plus Mowing & Fertilization',
      'Annual core aeration & top-dressing',
      'Bi-monthly shrub trimming & bed weeding',
      'Spring & fall mulch refresh discount (15% off)',
      'Priority weather rescheduling & soil test',
    ],
  },
];

export const DESIGN_PACKAGES = [
  {
    name: 'Concept Plan',
    price: '$750 – $1,250',
    timeline: '1–2 weeks',
    bestFor: 'Front yard refreshes, single patio additions, or planting bed makeovers.',
    includes: [
      'On-site walkthrough & sun/drainage analysis',
      'Scaled 2D colored master layout',
      'Suggested plant list & mulch/stone finishes',
      'One revision round + build estimate range',
    ],
  },
  {
    name: 'Full Design',
    price: '$1,800 – $3,800',
    timeline: '2–4 weeks',
    bestFor: 'Complete front & backyard transformations with hardscaping and lighting.',
    includes: [
      'Detailed topographic & utility site survey',
      '3D perspective renderings from 4 viewpoints',
      'Complete planting, hardscape, drainage & lighting plans',
      'Two revision rounds + physical stone sample box',
    ],
  },
  {
    name: 'Design + Build',
    price: 'Custom ($15,000+)',
    timeline: '4–10 weeks build',
    bestFor: 'Turnkey outdoor living rooms, kitchens, pergolas, and full estates.',
    includes: [
      'Concept fee credited 100% toward installation',
      'Dedicated project manager & weekly photo updates',
      'Permit coordination & 811 utility locating',
      'Hardscape & plant workmanship warranty',
    ],
  },
];

export const DESIGN_STYLES = [
  {
    name: 'Modern',
    description: 'Clean geometric pavers, architectural agave, black river rock, steel edging, and linear fire features.',
    materials: 'Large-format porcelain · Board-formed concrete · Cedar',
  },
  {
    name: 'Cottage Garden',
    description: 'Overflowing layered perennials, roses, lavender, gravel paths, and soft curved limestone borders.',
    materials: 'Tumbled limestone · Pea gravel · Repurposed brick',
  },
  {
    name: 'Mediterranean',
    description: 'Drought-hardy olive trees, rosemary, terracotta accents, warm travertine terraces, and courtyard seating.',
    materials: 'Warm travertine · Stucco walls · Clay planters',
  },
  {
    name: 'Native & Low-Water',
    description: 'Pollinator-friendly Texas natives, ornamental muhly grasses, decomposed granite, and rainwater swales.',
    materials: 'Decomposed granite · Flagstone · Cedar mulch',
  },
  {
    name: 'Japanese',
    description: 'Calm gravel basins, moss boulders, sculptural maples, stepping stones, and subtle bamboo screening.',
    materials: 'Basalt boulders · Raked granite · Dark cedar',
  },
  {
    name: 'Formal',
    description: 'Symmetrical clipped boxwood hedges, central water bowls, crisp turf squares, and classic stone axes.',
    materials: 'Cut ashlar limestone · Clay pavers · White marble chips',
  },
];

export const HARDSCAPE_FEATURES = [
  { title: 'Patios & Terraces', detail: 'Custom paver and natural stone entertaining areas built on compacted bases.', price: 'From $24/sq ft' },
  { title: 'Walkways & Stepping Stones', detail: 'Curved flagstone paths and bordered front entries with positive drainage.', price: 'From $18/sq ft' },
  { title: 'Retaining & Seating Walls', detail: 'Engineered stone and block walls that reclaim sloped yards and add seating.', price: 'From $42/sq ft face' },
  { title: 'Fire Pits & Fireplaces', detail: 'Wood-burning or natural gas stacked-stone gathering rings and hearths.', price: 'From $2,800' },
  { title: 'Outdoor Kitchens', detail: 'Weather-rated built-in grills, stone counters, beverage chillers, and sinks.', price: 'From $12,500' },
  { title: 'Pergolas & Shade Structures', detail: 'Rough-sawn Western Red Cedar pergolas with optional lighting and fans.', price: 'From $6,800' },
  { title: 'Architectural Lighting', detail: 'Solid brass 2700K uplights, path lights, and under-cap wall illumination.', price: 'From $1,650' },
];

export const HARDSCAPE_MATERIALS = [
  {
    name: 'Interlocking Pavers',
    pros: 'Freeze-thaw durable, wide color range, easy single-stone replacement.',
    bestFor: 'Driveways, large family patios, pool decks.',
  },
  {
    name: 'Natural Stone',
    pros: 'One-of-a-kind Austin limestone, Lueders, or flagstone texture that stays cool underfoot.',
    bestFor: 'Luxury patios, curved walkways, seating walls.',
  },
  {
    name: 'Architectural Concrete',
    pros: 'Crisp poured pads, broom or exposed aggregate finish, sleek modern lines.',
    bestFor: 'Minimalist modern patios, outdoor kitchen pads, steps.',
  },
  {
    name: 'Western Red Cedar',
    pros: 'Naturally rot-resistant aromatic timber that frames outdoor rooms warmly.',
    bestFor: 'Pergolas, privacy screens, raised vegetable beds.',
  },
];

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: 'Lawns' | 'Gardens' | 'Patios' | 'Walkways' | 'Retaining Walls' | 'Outdoor Kitchens' | 'Lighting' | 'Irrigation';
  image: string;
  beforeImage: string;
  afterImage: string;
  summary: string;
  timeline: string;
  budgetRange: string;
  areaSqFt: number;
  clientGoals: string[];
  challenges: string[];
  materialsUsed: string[];
  plantsUsed: string[];
  gallery: string[];
  testimonial: {
    quote: string;
    author: string;
    neighborhood: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    slug: 'tarrytown-fire-pit-patio',
    title: 'Tarrytown Fire Pit & Turf Transformation',
    location: 'Austin, TX (78703)',
    category: 'Patios',
    image: IMAGES.afterYard,
    beforeImage: IMAGES.beforeYard,
    afterImage: IMAGES.afterYard,
    summary: 'Replaced patchy clay lawn and a cracked concrete slab with a sweeping paver patio, curved seating wall, fire pit, and emerald sod.',
    timeline: '3.5 weeks',
    budgetRange: '$32,000 – $38,000',
    areaSqFt: 1850,
    clientGoals: [
      'Create an inviting evening gathering zone for 8 guests',
      'Eliminate muddy spots where the dogs ran along the fence',
      'Add low-maintenance perennial borders with warm path lighting',
    ],
    challenges: [
      'Poor clay drainage kept standing water near the back steps after heavy rain',
      'Narrow 40-inch side gate required compact tracked excavation equipment',
    ],
    materialsUsed: ['Tumbled earth-blend pavers', 'Curved segmental seating wall', 'Natural gas fire pit ring', 'Dark double-shredded hardwood mulch', 'Brass 2700K LED path fixtures'],
    plantsUsed: ['Limelight Hydrangea', 'Mexican Feather Grass', 'Black-Eyed Susan', 'Salvia Greggii', 'Zoysia Palisades Sod'],
    gallery: [IMAGES.afterYard, IMAGES.beforeYard, IMAGES.heroPatio],
    testimonial: {
      quote: 'Alder & Stone completely changed how we use our home. We spend four nights a week around the fire pit now, and the drainage issue is completely gone.',
      author: 'Hannah & Greg Miller',
      neighborhood: 'Tarrytown',
    },
  },
  {
    id: 'proj-2',
    slug: 'west-lake-outdoor-kitchen',
    title: 'West Lake Cedar Pergola & Outdoor Kitchen',
    location: 'West Lake Hills, TX (78746)',
    category: 'Outdoor Kitchens',
    image: IMAGES.heroPatio,
    beforeImage: IMAGES.beforeYard,
    afterImage: IMAGES.heroPatio,
    summary: 'Full backyard outdoor room with travertine terrace, L-shaped stone grill island, cedar pergola, string lighting, and native screening.',
    timeline: '6 weeks',
    budgetRange: '$68,000 – $78,000',
    areaSqFt: 2400,
    clientGoals: [
      'Host large family dinners outside through spring and fall',
      'Frame views toward the oak trees while keeping afternoon sun blocked',
      'Integrate warm architectural lighting without glare',
    ],
    challenges: [
      '22-inch grade drop across the patio footprint required engineered limestone borders',
      'Coordinated gas, water, and 120V electrical runs with city inspection',
    ],
    materialsUsed: ['Natural travertine pavers', 'Chopped Austin limestone veneer', 'Honed granite countertops', 'Rough-sawn Western Red Cedar pergola', 'Low-voltage under-cap & string LEDs'],
    plantsUsed: ['Maiden Grass', 'Purple Wisteria', 'Dwarf Yaupon Holly', 'White Mistflower'],
    gallery: [IMAGES.heroPatio, IMAGES.heroLawn, IMAGES.afterYard],
    testimonial: {
      quote: 'Every crew member was polite, on time, and cleaned the driveway before leaving each day. The stonework looks like it has always belonged to the house.',
      author: 'David & Priya Patel',
      neighborhood: 'West Lake Hills',
    },
  },
  {
    id: 'proj-3',
    slug: 'barton-creek-flagstone-walk',
    title: 'Barton Creek Flagstone Entry & Native Beds',
    location: 'Austin, TX (78704)',
    category: 'Walkways',
    image: IMAGES.heroWalkway,
    beforeImage: IMAGES.beforeYard,
    afterImage: IMAGES.heroWalkway,
    summary: 'Hand-fitted curved flagstone entry path surrounded by fragrant lavender, dwarf boxwood, and blooming pollinator perennials.',
    timeline: '10 days',
    budgetRange: '$14,500 – $18,000',
    areaSqFt: 920,
    clientGoals: [
      'Boost front curb appeal without high water bills',
      'Replace narrow cracked builder concrete with a wide welcoming walk',
      'Attract bees, butterflies, and hummingbirds naturally',
    ],
    challenges: [
      'Mature live oak surface roots required careful hand excavation around the trunk',
      'Sloped front yard needed subtle stepping elevation changes',
    ],
    materialsUsed: ['Oklahoma natural flagstone', 'Compacted decomposed granite sub-base', 'Subsurface drip irrigation', 'Screened organic compost blend'],
    plantsUsed: ['Spanish Lavender', 'Wintergreen Boxwood', 'Hot Lips Salvia', 'Pink Muhly Grass', 'Trailing Rosemary'],
    gallery: [IMAGES.heroWalkway, IMAGES.designCrew, IMAGES.heroLawn],
    testimonial: {
      quote: 'Neighbors stop on their morning walks to ask who designed our front yard. The drip system cut our summer watering bill almost in half.',
      author: 'Claire Bennett',
      neighborhood: 'Barton Creek',
    },
  },
  {
    id: 'proj-4',
    slug: 'round-rock-estate-lawn',
    title: 'Round Rock Estate Lawn & Terrace',
    location: 'Round Rock, TX (78681)',
    category: 'Lawns',
    image: IMAGES.heroLawn,
    beforeImage: IMAGES.beforeYard,
    afterImage: IMAGES.heroLawn,
    summary: 'Regraded half-acre backyard featuring thick striped Zoysia turf, tiered limestone garden borders, white hydrangeas, and modern seating.',
    timeline: '4 weeks',
    budgetRange: '$41,000 – $48,000',
    areaSqFt: 6200,
    clientGoals: [
      'Open flat lawn space for kids to play soccer safely',
      'Clean layered flower beds that frame the stone home',
      'Automated smart watering matched to sun and shade zones',
    ],
    challenges: [
      'Exposed bedrock pockets required hauled topsoil builds for healthy turf roots',
      'Preserving two heritage oak root zones during regrading',
    ],
    materialsUsed: ['Dry-stack limestone border wall', 'Lueders limestone patio slabs', 'Dark hardwood mulch', 'Smart 8-zone Wi-Fi irrigation controller'],
    plantsUsed: ['Oakleaf & Annabelle Hydrangea', 'Henry Duelberg Salvia', 'Blue Agave', 'Zoysia Emerald Sod'],
    gallery: [IMAGES.heroLawn, IMAGES.heroWalkway, IMAGES.afterYard],
    testimonial: {
      quote: 'They transformed a rocky slope into the flattest, greenest yard on our block. Our weekly maintenance crew keeps it spotless.',
      author: 'Marcus & Elena Ortiz',
      neighborhood: 'Round Rock',
    },
  },
  {
    id: 'proj-5',
    slug: 'lakeway-retaining-wall-beds',
    title: 'Lakeway Retaining Wall & Perennial Borders',
    location: 'Lakeway, TX (78734)',
    category: 'Retaining Walls',
    image: IMAGES.heroLawn,
    beforeImage: IMAGES.beforeYard,
    afterImage: IMAGES.afterYard,
    summary: 'Curved limestone retaining walls creating leveled planting terraces filled with deer-resistant color and automatic drip zones.',
    timeline: '2.5 weeks',
    budgetRange: '$24,000 – $29,000',
    areaSqFt: 1400,
    clientGoals: [
      'Stop soil wash-out across the backyard slope',
      'Keep beds deer-resistant and lush all summer',
      'Install discreet step and wall cap lighting',
    ],
    challenges: [
      'Steep rocky terrain required perforated French drains behind every wall tier',
    ],
    materialsUsed: ['Natural roughback limestone', 'Geogrid & washed gravel backfill', 'French drain outlet piping'],
    plantsUsed: ['Texas Sage', 'Red Yucca', 'Mexican Bush Sage', 'Dwarf Palmetto'],
    gallery: [IMAGES.heroLawn, IMAGES.afterYard],
    testimonial: {
      quote: 'Zero erosion after the biggest spring storms we have had in years, and the deer leave every single plant alone.',
      author: 'Tom Gallagher',
      neighborhood: 'Lakeway',
    },
  },
  {
    id: 'proj-6',
    slug: 'cedar-park-lighting-irrigation',
    title: 'Cedar Park Dusk Lighting & Drip Retrofit',
    location: 'Cedar Park, TX (78613)',
    category: 'Lighting',
    image: IMAGES.heroPatio,
    beforeImage: IMAGES.beforeYard,
    afterImage: IMAGES.heroPatio,
    summary: 'Full 22-fixture brass LED architectural lighting design paired with a water-saving drip conversion across all foundation beds.',
    timeline: '3 days',
    budgetRange: '$7,800 – $9,500',
    areaSqFt: 3100,
    clientGoals: [
      'Highlight mature live oaks and entry walkway safely at night',
      'Eliminate overspray onto brick walls and driveway',
    ],
    challenges: [
      'Older 1990s sprinkler valves needed replacement before converting bed zones to drip',
    ],
    materialsUsed: ['Solid brass LED uplights & path lights', '300W stainless multi-tap transformer', 'Netafim pressure-compensating drip line'],
    plantsUsed: ['Existing live oaks', 'Dwarf Nandina', 'Liriope borders'],
    gallery: [IMAGES.heroPatio, IMAGES.heroWalkway],
    testimonial: {
      quote: 'Our home looks like a resort at dusk now. The lighting crew even came back after sunset to adjust two tree angles.',
      author: 'Rachel & Kevin Brooks',
      neighborhood: 'Cedar Park',
    },
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Nora Halstead',
    role: 'Founder & Lead Landscape Designer',
    bio: '18 years designing residential and HOA landscapes across Central Texas, specializing in native drought-smart gardens and natural stone rooms.',
    credentials: 'BS Horticulture, Texas A&M',
  },
  {
    name: 'Mateo Morales',
    role: 'Hardscape & Masonry Director',
    bio: 'Oversees every paver patio, retaining wall, outdoor kitchen, and cedar pergola crew with a focus on base engineering and tight joinery.',
    credentials: 'ICPI Certified Installer',
  },
  {
    name: 'Derek Callahan',
    role: 'Licensed Irrigator & Drainage Lead',
    bio: 'Specializes in smart water-saving drip retrofits, French drainage, rainwater harvesting, and Texas watering-rule compliance.',
    credentials: 'TXLI-48291 Licensed Irrigator',
  },
  {
    name: 'Lydia Park',
    role: 'Maintenance Operations Manager',
    bio: 'Coordinates our weekly lawn care routes, organic fertilization calendar, seasonal cleanups, and proactive client communication.',
    credentials: 'TDA-094821 Applicator',
  },
];

export const SERVICE_AREAS = [
  { city: 'Austin', state: 'TX', zips: '78701, 78702, 78703, 78704, 78731, 78756, 78757', description: 'Central Austin, Tarrytown, Hyde Park, Barton Hills, and South Congress lawns and design-build.' },
  { city: 'West Lake Hills', state: 'TX', zips: '78746', description: 'Custom stone terraces, deer-resistant Hill Country planting, and estate weekly care.' },
  { city: 'Round Rock', state: 'TX', zips: '78664, 78665, 78681', description: 'Full-service residential lawn plans, HOA grounds maintenance, sod, and family patios.' },
  { city: 'Cedar Park', state: 'TX', zips: '78613', description: 'Smart irrigation tune-ups, outdoor lighting, shade trees, and seasonal cleanups.' },
  { city: 'Lakeway', state: 'TX', zips: '78734, 78738', description: 'Engineered retaining walls, drought-tolerant gardens, and outdoor kitchens.' },
  { city: 'Dripping Springs', state: 'TX', zips: '78620', description: 'Acreage landscape planning, flagstone walkways, and rainwater-smart beds.' },
  { city: 'Bee Cave', state: 'TX', zips: '78738', description: 'Commercial retail grounds, luxury backyards, fire pits, and year-round turf care.' },
  { city: 'Georgetown', state: 'TX', zips: '78626, 78628, 78633', description: 'Low-maintenance turf renovations, bed mulching, and senior-friendly lawn plans.' },
];

export const TESTIMONIALS = [
  {
    name: 'Hannah Miller',
    location: 'Tarrytown, Austin',
    rating: 5,
    source: 'Google',
    project: 'Patio & Fire Pit',
    quote: 'From the first sketch to the final sweep of the pavers, Alder & Stone stayed on schedule and kept us informed. Our backyard went from unusable dirt to our favorite room.',
    image: IMAGES.afterYard,
  },
  {
    name: 'David Patel',
    location: 'West Lake Hills',
    rating: 5,
    source: 'Angi',
    project: 'Outdoor Kitchen & Pergola',
    quote: 'Pricing was transparent from day one with zero surprise add-ons. The masonry craftsmanship and dusk lighting exceeded what we imagined.',
    image: IMAGES.heroPatio,
  },
  {
    name: 'Claire Bennett',
    location: 'Barton Creek',
    rating: 5,
    source: 'Nextdoor',
    project: 'Flagstone Walkway & Gardens',
    quote: 'Three neighbors asked for their phone number the week they finished. Every plant is thriving and our summer irrigation bill actually dropped.',
    image: IMAGES.heroWalkway,
  },
  {
    name: 'Marcus Ortiz',
    location: 'Round Rock',
    rating: 5,
    source: 'Yelp',
    project: 'Weekly Lawn Care Plan',
    quote: 'For two years running, our crew has shown up every Tuesday morning like clockwork. Gates are always latched and the edging is razor sharp.',
    image: IMAGES.heroLawn,
  },
  {
    name: 'Stephanie Ross',
    location: 'HOA Board President, Cedar Park',
    rating: 5,
    source: 'Google',
    project: 'Commercial & HOA Grounds',
    quote: 'Switching our 140-home community to Alder & Stone cut resident complaints to zero. Their monthly irrigation audit report is a lifesaver.',
    image: IMAGES.designCrew,
  },
  {
    name: 'Tom Gallagher',
    location: 'Lakeway',
    rating: 5,
    source: 'Nextdoor',
    project: 'Retaining Wall',
    quote: 'Honest advice, solid drainage behind the limestone walls, and fair pricing. Easily the most reliable contractor we have hired in Austin.',
    image: IMAGES.afterYard,
  },
];

export const REVIEW_BADGES = [
  { platform: 'Google', rating: '4.9 / 5', count: '380+ Reviews' },
  { platform: 'Yelp', rating: '4.8 / 5', count: '95+ Reviews' },
  { platform: 'Angi', rating: '4.9 / 5', count: '110+ Reviews' },
  { platform: 'Nextdoor', rating: 'Neighborhood Fave', count: '2024–2026' },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Lawn Care' | 'Planting' | 'Watering' | 'Pest & Weed' | 'Design Ideas';
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'spring-lawn-care-checklist-texas',
    title: 'Your Complete Spring Lawn Care Checklist for Thick, Green Turf',
    category: 'Lawn Care',
    date: 'March 12, 2026',
    readTime: '5 min read',
    author: 'Nora Halstead',
    image: IMAGES.heroLawn,
    excerpt: 'Timing your pre-emergent, first mow, and irrigation audit correctly in early spring prevents summer weeds and cuts watering stress.',
    sections: [
      {
        heading: '1. Start with a Soil-Temperature Pre-Emergent',
        body: 'Apply pre-emergent crabgrass control when soil temperatures consistently reach 55°F—usually late February to early March in Central Texas. Applying too late lets warm-season weeds germinate first.',
      },
      {
        heading: '2. Sharpen Mower Blades Before Cut Number One',
        body: 'Dull blades shred grass tips, turning the lawn beige and opening wounds to fungal stress. Give your blades a clean bevel and set decks slightly lower for the first spring scalp only if removing heavy winter thatch.',
      },
      {
        heading: '3. Audit Every Sprinkler Zone Before Heat Arrives',
        body: 'Turn each zone on for three minutes and walk the yard. Flag tilted heads, misting pressure, clogged drip emitters, or overspray hitting sidewalks. Fixing one cracked lateral pipe can save hundreds of gallons a week.',
      },
    ],
  },
  {
    slug: 'choosing-drought-tolerant-perennials',
    title: '7 Drought-Tolerant Perennials That Bloom From May to Frost',
    category: 'Planting',
    date: 'April 4, 2026',
    readTime: '4 min read',
    author: 'Nora Halstead',
    image: IMAGES.heroWalkway,
    excerpt: 'Build effortless curb appeal with native salvias, black-eyed Susan, lavender, and muhly grasses that thrive on half the water.',
    sections: [
      {
        heading: 'Layer Structure, Foliage, and Long-Season Color',
        body: 'Great beds combine evergreen anchors (like dwarf yaupon holly or boxwood) with mid-height flowering perennials and airy ornamental grasses for motion in the breeze.',
      },
      {
        heading: 'Match Plants to True Sun Hours',
        body: 'Track afternoon west-facing sun between 2 PM and 6 PM before buying nursery stock. Plants labeled full sun love six or more direct hours, whereas hydrangeas prefer bright morning light and afternoon shade.',
      },
    ],
  },
  {
    slug: 'smart-watering-schedules-summer',
    title: 'Deep & Infrequent: The Summer Watering Rule Most Homeowners Miss',
    category: 'Watering',
    date: 'June 18, 2026',
    readTime: '4 min read',
    author: 'Derek Callahan',
    image: IMAGES.afterYard,
    excerpt: 'Shallow daily watering creates weak surface roots. Learn how to cycle-and-soak clay soils for deeper resilience during August heat waves.',
    sections: [
      {
        heading: 'Why Early Morning Cycle-and-Soak Works',
        body: 'Split your weekly watering into two shorter back-to-back runs between 4 AM and 7 AM. The first soak softens clay soil so the second soak penetrates 6 inches deep instead of running into the gutter.',
      },
      {
        heading: 'Use the Screwdriver Test',
        body: 'Push a long flathead screwdriver into your lawn. If it glides easily to 5–6 inches, soil moisture is right where it should be. If it stops at 1 inch, extend your zone run time slightly.',
      },
    ],
  },
  {
    slug: 'outdoor-lighting-design-mistakes',
    title: 'How to Light a Backyard Patio Without Harsh Glare',
    category: 'Design Ideas',
    date: 'August 9, 2026',
    readTime: '3 min read',
    author: 'Mateo Morales',
    image: IMAGES.heroPatio,
    excerpt: 'Warm 2700K brass fixtures, downward step lighting, and subtle tree uplighting make outdoor spaces calm and inviting after sunset.',
    sections: [
      {
        heading: 'Always Choose Warm White (2700K)',
        body: 'Cool blue-white bulbs flatten limestone and plants. Warm 2700K LEDs flatter skin tones, cedar wood grain, and green foliage so the patio feels like a natural extension of your living room.',
      },
      {
        heading: 'Light the Destination, Not the Fixture',
        body: 'Hide fixture housings behind ornamental grasses or beneath stone wall caps so visitors experience soft pools of light rather than staring directly into bare bulbs.',
      },
    ],
  },
  {
    slug: 'eco-friendly-weed-pest-control',
    title: 'Pet- and Kid-Safe Lawn Care: Controlling Weeds & Grubs Naturally',
    category: 'Pest & Weed',
    date: 'September 22, 2026',
    readTime: '5 min read',
    author: 'Lydia Park',
    image: IMAGES.designCrew,
    excerpt: 'Healthy, dense turf crowds out weeds naturally. Combine proper mowing height, organic compost top-dressing, and targeted treatments.',
    sections: [
      {
        heading: 'Raise Your Mower Deck',
        body: 'Letting turf grow half an inch taller shades weed seeds from germinating and keeps soil 5–8 degrees cooler during hot afternoons.',
      },
      {
        heading: 'Spot-Treat Rather Than Blanket-Spray',
        body: 'Once pre-emergent holds the line, target only active broadleaf clusters instead of applying unnecessary chemicals across the whole property.',
      },
    ],
  },
];

export interface PlantItem {
  id: string;
  commonName: string;
  botanicalName: string;
  type: 'Trees' | 'Shrubs' | 'Perennials' | 'Grasses' | 'Groundcovers';
  sun: 'Full Sun' | 'Part Shade' | 'Full Shade';
  water: 'Low' | 'Moderate' | 'Regular';
  matureSize: string;
  usdaZones: string;
  zoneMin: number;
  zoneMax: number;
  deerResistant: boolean;
  bloomNote: string;
}

export const PLANTS: PlantItem[] = [
  { id: 'p1', commonName: 'Texas Live Oak', botanicalName: 'Quercus fusiformis', type: 'Trees', sun: 'Full Sun', water: 'Low', matureSize: '30–40 ft H × 45–60 ft W', usdaZones: '7–10', zoneMin: 7, zoneMax: 10, deerResistant: true, bloomNote: 'Evergreen shade canopy' },
  { id: 'p2', commonName: 'Redbud', botanicalName: 'Cercis canadensis', type: 'Trees', sun: 'Part Shade', water: 'Moderate', matureSize: '15–25 ft H × 18–25 ft W', usdaZones: '4–9', zoneMin: 4, zoneMax: 9, deerResistant: true, bloomNote: 'Magenta spring blooms' },
  { id: 'p3', commonName: 'Autumn Blaze Maple', botanicalName: 'Acer × freemanii', type: 'Trees', sun: 'Full Sun', water: 'Moderate', matureSize: '40–50 ft H × 30–40 ft W', usdaZones: '3–8', zoneMin: 3, zoneMax: 8, deerResistant: false, bloomNote: 'Fiery scarlet fall foliage' },
  { id: 'p4', commonName: 'Dwarf Yaupon Holly', botanicalName: 'Ilex vomitoria Nana', type: 'Shrubs', sun: 'Full Sun', water: 'Low', matureSize: '3–4 ft H × 3–5 ft W', usdaZones: '7–10', zoneMin: 7, zoneMax: 10, deerResistant: true, bloomNote: 'Compact evergreen mound' },
  { id: 'p5', commonName: 'Texas Sage', botanicalName: 'Leucophyllum frutescens', type: 'Shrubs', sun: 'Full Sun', water: 'Low', matureSize: '5–8 ft H × 4–6 ft W', usdaZones: '8–11', zoneMin: 8, zoneMax: 11, deerResistant: true, bloomNote: 'Silver leaves, purple blooms after rain' },
  { id: 'p6', commonName: 'Limelight Hydrangea', botanicalName: 'Hydrangea paniculata', type: 'Shrubs', sun: 'Part Shade', water: 'Regular', matureSize: '6–8 ft H × 6–8 ft W', usdaZones: '3–9', zoneMin: 3, zoneMax: 9, deerResistant: false, bloomNote: 'Large chartreuse-white summer panicles' },
  { id: 'p7', commonName: 'Wintergreen Boxwood', botanicalName: 'Buxus microphylla', type: 'Shrubs', sun: 'Part Shade', water: 'Moderate', matureSize: '3–4 ft H × 3–4 ft W', usdaZones: '4–9', zoneMin: 4, zoneMax: 9, deerResistant: true, bloomNote: 'Classic formal green edging' },
  { id: 'p8', commonName: 'Autumn Sage', botanicalName: 'Salvia greggii', type: 'Perennials', sun: 'Full Sun', water: 'Low', matureSize: '2–3 ft H × 2–3 ft W', usdaZones: '6–10', zoneMin: 6, zoneMax: 10, deerResistant: true, bloomNote: 'Hummingbird favorite red/pink blooms' },
  { id: 'p9', commonName: 'Black-Eyed Susan', botanicalName: 'Rudbeckia fulgida', type: 'Perennials', sun: 'Full Sun', water: 'Moderate', matureSize: '2–3 ft H × 1.5–2 ft W', usdaZones: '3–9', zoneMin: 3, zoneMax: 9, deerResistant: true, bloomNote: 'Golden summer-to-fall daisies' },
  { id: 'p10', commonName: 'Spanish Lavender', botanicalName: 'Lavandula stoechas', type: 'Perennials', sun: 'Full Sun', water: 'Low', matureSize: '1.5–2 ft H × 2 ft W', usdaZones: '7–9', zoneMin: 7, zoneMax: 9, deerResistant: true, bloomNote: 'Fragrant silver foliage & purple spikes' },
  { id: 'p11', commonName: 'Cast Iron Plant', botanicalName: 'Aspidistra elatior', type: 'Perennials', sun: 'Full Shade', water: 'Low', matureSize: '2–2.5 ft H × 2 ft W', usdaZones: '7–11', zoneMin: 7, zoneMax: 11, deerResistant: true, bloomNote: 'Indestructible deep shade foliage' },
  { id: 'p12', commonName: 'Pink Muhly Grass', botanicalName: 'Muhlenbergia capillaris', type: 'Grasses', sun: 'Full Sun', water: 'Low', matureSize: '3 ft H × 3 ft W', usdaZones: '5–10', zoneMin: 5, zoneMax: 10, deerResistant: true, bloomNote: 'Cloudy pink autumn plumes' },
  { id: 'p13', commonName: 'Mexican Feather Grass', botanicalName: 'Nassella tenuissima', type: 'Grasses', sun: 'Full Sun', water: 'Low', matureSize: '2 ft H × 2 ft W', usdaZones: '7–10', zoneMin: 7, zoneMax: 10, deerResistant: true, bloomNote: 'Fine swaying golden-green strands' },
  { id: 'p14', commonName: 'Silver Ponyfoot', botanicalName: 'Dichondra argentea', type: 'Groundcovers', sun: 'Full Sun', water: 'Low', matureSize: '4 in H × 3–5 ft W', usdaZones: '8–11', zoneMin: 8, zoneMax: 11, deerResistant: true, bloomNote: 'Cascading metallic silver carpet' },
  { id: 'p15', commonName: 'Asiatic Jasmine', botanicalName: 'Trachelospermum asiaticum', type: 'Groundcovers', sun: 'Part Shade', water: 'Low', matureSize: '6–12 in H × spreading', usdaZones: '7–10', zoneMin: 7, zoneMax: 10, deerResistant: true, bloomNote: 'Dense erosion-control evergreen mat' },
  { id: 'p16', commonName: 'Pigeonberry', botanicalName: 'Rivina humilis', type: 'Groundcovers', sun: 'Full Shade', water: 'Moderate', matureSize: '1–2 ft H × 2 ft W', usdaZones: '8–11', zoneMin: 8, zoneMax: 11, deerResistant: true, bloomNote: 'Tiny pink blooms & scarlet berries for birds' },
];

export const SEASONAL_CALENDAR = [
  { month: 'January', tasks: ['Dormant oak & shade tree pruning (seal all cuts)', 'Apply winter pre-emergent planning check', 'Protect tender perennials ahead of freezes'] },
  { month: 'February', tasks: ['Cut back ornamental grasses before new shoots', 'Apply early spring pre-emergent weed control', 'Inspect & pressure-test irrigation heads'] },
  { month: 'March', tasks: ['Spring bed cleanup, deep edging & fresh mulch', 'Begin weekly mowing once turf greens up', 'Plant cool-season color & bare-root trees'] },
  { month: 'April', tasks: ['First organic-blend lawn fertilization', 'Install warm-season sod & native perennials', 'Adjust watering schedule to spring rainfall'] },
  { month: 'May', tasks: ['Deadhead spring blooms & trim light shrubs', 'Core aerate compacted clay turf', 'Check lawn for early grub or chinch bug signs'] },
  { month: 'June', tasks: ['Raise mower deck 0.5" for heat protection', 'Run summer cycle-and-soak irrigation audit', 'Mulch bare tree rings to retain soil moisture'] },
  { month: 'July', tasks: ['Spot-treat summer weeds (avoid blanket sprays)', 'Deep-soak newly planted trees twice weekly', 'Inspect brass outdoor lighting fixtures & timers'] },
  { month: 'August', tasks: ['Keep mower blades sharp during peak growth', 'Monitor city watering restrictions & drip emitters', 'Plan autumn hardscape or patio builds'] },
  { month: 'September', tasks: ['Fall core aeration & overseeding window opens', 'Apply fall pre-emergent weed barrier', 'Plant fall-blooming salvias & muhly grass'] },
  { month: 'October', tasks: ['Begin regular leaf mulching & haul-away', 'Fall tree & shrub deep-root fertilization', 'Refresh front garden beds with cool-season color'] },
  { month: 'November', tasks: ['Final thorough leaf cleanup & gutter clearing', 'Winterize outdoor hoses & check backflow wrap', 'Book winter stone patio & pergola projects'] },
  { month: 'December', tasks: ['Dormant rose & fruit tree structural pruning', 'Check freeze-watch readiness for irrigation valves', 'Lock in next year’s weekly lawn care route'] },
];

export const USDA_PLANTING_CALENDAR: Record<string, { label: string; spring: string; summer: string; fall: string; winter: string }> = {
  '3-5': {
    label: 'Zones 3–5 (Upper Midwest, Northern Plains, New England)',
    spring: 'May–June: Plant cold-hardy perennials, shrubs, shade trees, and cool-season fescue seed after last frost.',
    summer: 'July–August: Water new transplants deeply; deadhead perennials and add 3" wood mulch.',
    fall: 'September–October: Ideal for spring bulbs, evergreens, aeration, and dormant tree preparation.',
    winter: 'November–April: Ground frozen; plan landscape designs, hardscape permits, and winter snow routes.',
  },
  '6-7': {
    label: 'Zones 6–7 (Mid-Atlantic, Ohio Valley, Pacific NW)',
    spring: 'March–May: Install boxwood, hydrangeas, maples, and core-aerate cool-season lawns.',
    summer: 'June–August: Prune spring bloomers after flowering; maintain smart watering schedules.',
    fall: 'September–November: Prime planting window for turf seeding, perennials, and retaining walls.',
    winter: 'December–February: Dormant structural pruning, soil testing, and spring mulch booking.',
  },
  '8-9': {
    label: 'Zones 8–9 (Austin TX, Southeast, Gulf Coast, Southwest)',
    spring: 'March–May: Plant native salvias, muhly grasses, Zoysia/Bermuda sod, and drought-smart beds.',
    summer: 'June–August: Focus on drip irrigation, heat-tolerant color, and higher mowing decks.',
    fall: 'September–November: Best overall season for trees, shrubs, perennials, and natural stone patios.',
    winter: 'December–February: Dormant oak pruning (seal wounds), freeze protection, and weed pre-emergent.',
  },
  '10-11': {
    label: 'Zones 10–11 (South Florida, Coastal Southern California)',
    spring: 'February–April: Install palms, tropical accents, ornamental grasses, and warm-season sod.',
    summer: 'May–September: Manage drainage for heavy summer rains and monitor tropical pests.',
    fall: 'October–November: Prime time to plant cool-season herbs, annuals, and low-water succulents.',
    winter: 'December–January: Light shaping, mulch refresh, and full-scale outdoor kitchen construction.',
  },
};

export const FAQS = [
  {
    category: 'Pricing & Estimates',
    q: 'Are on-site estimates really free?',
    a: 'Yes. We walk your property, measure square footage, discuss goals, and deliver a clear written estimate with no obligation. Final pricing is confirmed after an on-site estimate.',
  },
  {
    category: 'Pricing & Estimates',
    q: 'What payment options do you accept?',
    a: 'We accept major credit cards, ACH bank transfer, checks, and monthly auto-pay for recurring lawn care plans. Larger design-build installations use simple milestone draws.',
  },
  {
    category: 'Scheduling & Weather',
    q: 'How do you handle rain, storms, or extreme heat?',
    a: 'Services may be rescheduled due to weather so crews stay safe and equipment never ruts wet lawns. We notify you by text and move your visit to the next available dry window.',
  },
  {
    category: 'Pets & Kids',
    q: 'Are your lawn treatments safe for children and pets?',
    a: 'Yes. We favor organic-blend fertilizers and targeted spot treatments. When applying liquid weed control, please keep kids and pets off treated grass until fully dry (typically 2–4 hours).',
  },
  {
    category: 'Irrigation & Watering',
    q: 'Do you help with city watering rules and permits?',
    a: 'Yes. Our licensed irrigators program smart controllers to match local drought schedules and coordinate permits for retaining walls over 4 feet, pergolas, or utility locates.',
  },
  {
    category: 'Warranties',
    q: 'Do plants and hardscaping come with a warranty?',
    a: 'Hardscape stonework carries a 3-year workmanship warranty against base settling. Plant warranties apply to plants installed by us when watering and care instructions are followed (6 months to 1 year depending on stock).',
  },
  {
    category: 'Cancellations',
    q: 'Can I pause or cancel a lawn care plan anytime?',
    a: 'Yes — no long-term lock-in contracts on residential plans. Just send us a note 7 days before your next scheduled visit to pause, adjust frequency, or cancel.',
  },
];

export const CAREERS = [
  {
    title: 'Crew Member (Lawn & Garden)',
    type: 'Full-Time · Austin, TX',
    pay: '$20 – $24 / hr + overtime',
    summary: 'Operate commercial mowers, trimmers, and edgers, assist with mulching, sod, and seasonal bed installs on residential properties.',
  },
  {
    title: 'Crew Leader / Foreman',
    type: 'Full-Time · Austin, TX',
    pay: '$26 – $32 / hr + bonuses',
    summary: 'Lead a 3-person maintenance or install crew, inspect completed work with homeowners, and keep routes running safely and on time.',
  },
  {
    title: 'Landscape Designer',
    type: 'Full-Time · Hybrid / Field',
    pay: '$68,000 – $88,000 / yr',
    summary: 'Conduct client site consultations, create scaled 2D/3D backyard designs, specify Texas native plants, and present build proposals.',
  },
  {
    title: 'Licensed Irrigation Technician',
    type: 'Full-Time · Austin, TX',
    pay: '$28 – $36 / hr + truck',
    summary: 'Diagnose leaks, convert spray zones to drip, wire smart Wi-Fi controllers, and perform seasonal commercial/HOA audits.',
  },
  {
    title: 'Estimator / Sales Consultant',
    type: 'Full-Time · Field + Office',
    pay: '$60,000 base + commission',
    summary: 'Walk residential and HOA properties, measure accurately, build clear itemized quotes, and coordinate handoff to production.',
  },
];

export const LEGAL_SECTIONS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'January 2026',
    paragraphs: [
      'Alder & Stone Landscapes respects your privacy. Any details submitted through our quote, contact, newsletter, or job application forms are used solely to respond to your inquiry, prepare estimates, or provide requested landscaping services.',
      'We do not sell, rent, or trade your personal information to third-party data brokers. Form submissions shown on this demonstration site remain strictly inside your browser session and are not transmitted to an external email server.',
      'California Privacy Notice (CCPA/CPRA): California residents have the right to request disclosure of personal information collected, request deletion, and opt out of any sale or sharing of personal data. Contact hello@alderandstonelandscapes.com for privacy requests.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'January 2026',
    paragraphs: [
      'All dollar amounts displayed on this website, in lawn care plan previews, and in interactive calculators are starting estimates only. Final pricing is confirmed in writing after an on-site estimate.',
      'Underground utilities: Please call 811 before any digging project. Our team handles utility locating for installation work; homeowners are responsible for marking private lines (low-voltage lighting, pool plumbing, invisible pet fences).',
      'Property access: Please unlock gates and secure pets prior to scheduled service windows. Visits missed due to locked gates may incur a brief return trip fee.',
    ],
  },
  warranty: {
    title: 'Warranty Policy (Plants & Hardscape)',
    updated: 'January 2026',
    paragraphs: [
      'Plant Warranty: Plant warranties apply to trees, shrubs, and perennials supplied and installed by Alder & Stone Landscapes when written watering and care instructions are followed. Extreme freezes, drought neglect, storm uprooting, deer/pet damage, and unapproved chemical applications are excluded.',
      'Hardscape Workmanship Warranty: Paver patios, flagstone walkways, and engineered retaining walls are covered for 3 years against base settling or structural workmanship defects under normal residential use.',
      'Material color variation, minor natural stone efflorescence, and hairline cracking in poured concrete are natural material characteristics and are not covered defects.',
    ],
  },
  weather: {
    title: 'Weather and Rescheduling Policy',
    updated: 'January 2026',
    paragraphs: [
      'Services may be rescheduled due to weather including heavy rain, lightning, saturated clay soil, severe heat advisories, or freezing conditions.',
      'When mowing or installation is postponed due to rain, your crew automatically rolls your visit to the next dry business day so turf is never compacted or rutted.',
      'Customers may reschedule or cancel non-contract single visits up to 24 hours ahead of the scheduled window without fee.',
    ],
  },
};
