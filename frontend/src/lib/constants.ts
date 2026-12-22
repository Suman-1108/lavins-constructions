export const BRAND = {
  name: 'LAVINS Constructions & Interiors',
  shortName: "LAVINS'",
  tagline: 'Building Dreams. Creating Excellence.',
  secondaryTagline: 'Your Vision. Our Expertise. A Stronger Future.',
  footerTagline: [
    'Building with Trust.',
    'Designing with Passion.',
    'Delivering with Excellence.',
  ],
  established: 2015,
  email: 'Lavinsconstruction@gmail.com',
  instagram: 'https://www.instagram.com/lavins_construction/',
  facebook: 'https://www.facebook.com/LavinsConstructions',
  locations: ['Tirunelveli', 'Thoothukudi', 'Nagercoil'] as const,
  colors: {
    primaryRed: '#AC1A2D',
    darkBurgundy: '#750F20',
    white: '#FFFFFF',
    offWhite: '#F8F8F8',
    charcoal: '#171717',
    secondaryGrey: '#686868',
    lightBorder: '#E5E5E5',
    concreteGrey: '#D9D9D9',
  },
  logoOriginal: '/logo/lavins-logo-original.jpg',
  logoTrimmed: '/logo/lavins-logo-trimmed.png',
};

export const CONSTRUCTION_STAGES = [
  {
    number: '01',
    key: 'surveying',
    label: 'LAND SURVEYING',
    headline: 'Every Great Structure Begins with Precision.',
    description:
      'Boundary demarcation, topographical levels, and red-line plot geometry establish exact structural alignment before excavation.',
  },
  {
    number: '02',
    key: 'planning',
    label: 'ARCHITECTURAL PLANNING',
    headline: 'Planning Every Detail.',
    description:
      'Dimensioned floor plans, spatial zoning, solar orientation, and structural grid lines map every square foot with clarity.',
  },
  {
    number: '03',
    key: 'foundation',
    label: 'FOUNDATION',
    headline: 'Strong Foundations. Lasting Trust.',
    description:
      'Engineered excavation, isolated footings, plinth beams, and vertical reinforcement columns anchor the structure for decades.',
  },
  {
    number: '04',
    key: 'structure',
    label: 'STRUCTURAL CONSTRUCTION',
    headline: 'Building with Precision.',
    description:
      'Ground-floor masonry, first-floor RCC slab casting, upper-level columns, and roof framing rise in disciplined sequence.',
  },
  {
    number: '05',
    key: 'exterior',
    label: 'EXTERIOR FINISHING',
    headline: 'Designed for Modern Living.',
    description:
      'Crisp white plaster, natural timber wall panels, toughened glass windows, cantilevered balconies, and garden landscaping take shape.',
  },
  {
    number: '06',
    key: 'interior',
    label: 'INTERIOR DESIGN',
    headline: 'Interiors That Reflect You.',
    description:
      'Stepping inside: bespoke living furniture, recessed false ceiling illumination, modular kitchen craft, and curated textures.',
  },
  {
    number: '07',
    key: 'handover',
    label: 'FINAL HANDOVER',
    headline: 'Your Dream. Our Commitment.',
    description:
      'Warm evening lighting awakens the completed villa, driveway, and landscape—inspected and ready for your family.',
  },
] as const;

export const WORK_PROCESS_STAGES = [
  { step: '01', title: 'Initial Consultation', detail: 'Understanding your lifestyle, plot particulars, and budget expectations.' },
  { step: '02', title: 'Site Visit & Surveying', detail: 'Boundary verification, soil inspection, and level measurement on site.' },
  { step: '03', title: 'Architectural Planning', detail: '2D floor plans, Vastu options, and 3D exterior massing concepts.' },
  { step: '04', title: 'Design & Estimation', detail: 'Detailed technical BOQ, structural drawings, and milestone schedule.' },
  { step: '05', title: 'Material Selection', detail: 'Curating steel, cement, stone, timber, glass, and interior finishes.' },
  { step: '06', title: 'Construction Execution', detail: 'Engineered RCC framing, masonry, MEP services, and site quality checks.' },
  { step: '07', title: 'Interior Finishing', detail: 'False ceilings, modular joinery, cabinetry, lighting, and painting.' },
  { step: '08', title: 'Final Inspection & Handover', detail: 'Comprehensive quality walkthrough and formal key handover.' },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: '11+ Years of Industry Experience',
    description: 'Established in 2015 with deep engineering and execution insight across southern Tamil Nadu.',
  },
  {
    title: '102 Successfully Completed Houses',
    description: 'Over a hundred residential homes delivered with structural integrity and lasting craft.',
  },
  {
    title: 'Complete Solutions Under One Roof',
    description: 'Land surveying, architectural planning, construction, and interiors integrated seamlessly.',
  },
  {
    title: 'Professional Design and Execution',
    description: 'IT-driven project tracking combined with experienced civil engineering supervision.',
  },
  {
    title: 'Quality Materials and Workmanship',
    description: 'Strict curing, reinforcement checks, and trusted branded structural & finishing materials.',
  },
  {
    title: 'Modern Architectural Concepts',
    description: 'Contemporary South Indian elevations balancing daylight, cross-ventilation, and elegance.',
  },
  {
    title: 'Customer-focused Approach',
    description: 'Transparent communication, clear specifications, and attentive post-handover support.',
  },
  {
    title: 'Commitment to Timely Delivery',
    description: 'Disciplined stage schedules keeping construction progress predictable and accountable.',
  },
];

export const INTERIOR_CATEGORIES = [
  'Living Room',
  'Bedroom',
  'Modular Kitchen',
  'Dining Room',
  'TV Unit',
  'Wardrobe',
  'False Ceiling',
  'Bathroom',
  'Office Interiors',
] as const;

export const MATERIAL_FINISHES = [
  { name: 'Natural wood', hex: '#B98756', roughness: 0.62, metalness: 0.04 },
  { name: 'Walnut', hex: '#5C3A21', roughness: 0.55, metalness: 0.05 },
  { name: 'White marble', hex: '#F3F2EE', roughness: 0.22, metalness: 0.08 },
  { name: 'Grey concrete', hex: '#8E9193', roughness: 0.85, metalness: 0.05 },
  { name: 'Matte black', hex: '#1F1F21', roughness: 0.72, metalness: 0.12 },
  { name: 'Beige', hex: '#DFD3C3', roughness: 0.78, metalness: 0.02 },
  { name: 'Ivory', hex: '#F7F4EC', roughness: 0.74, metalness: 0.02 },
] as const;
