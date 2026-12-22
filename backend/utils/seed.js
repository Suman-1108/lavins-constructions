import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import { connectDB, disconnectDB } from '../config/db.js';
import AdminUser from '../models/AdminUser.js';
import SiteSettings from '../models/SiteSettings.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import InteriorDesign from '../models/InteriorDesign.js';
import GalleryItem from '../models/GalleryItem.js';
import Model3D from '../models/Model3D.js';

const SERVICES_SEED = [
  {
    number: '01',
    slug: 'residential-building-construction',
    title: 'Residential Building Construction',
    shortDescription:
      'Custom independent homes engineered for South Indian climate, structural durability, and modern everyday living.',
    introduction:
      'From soil testing and architectural layout to structural framing, MEP services, and finishing, LAVINS delivers end-to-end residential building construction tailored to families across Tirunelveli, Thoothukudi, and Nagercoil.',
    heroImage: '/images/service-residential.png',
    scopeOfWork: [
      'Site evaluation, soil assessment, and structural layout marking',
      'RCC framed structure with earthquake-resistant detailing',
      'Brickwork/AAC masonry, waterproofing, and plastering',
      'Plumbing, concealed electrical, and rainwater harvesting systems',
      'Flooring, joinery, painting, and final quality handover',
    ],
    benefits: [
      'Transparent stage-wise cost estimation and progress tracking',
      'Climate-responsive ventilation and natural daylight planning',
      'Single-point accountability from foundation to handover',
      'Quality-verified steel, cement, and finishing materials',
    ],
    executionProcess: [
      { step: '01', title: 'Consultation & Brief', description: 'Understanding plot dimensions, family needs, and budget parameters.' },
      { step: '02', title: 'Planning & Approvals', description: 'Architectural floor plans, structural drawings, and technical BOQ.' },
      { step: '03', title: 'Structural Execution', description: 'Excavation, foundation, columns, beams, slabs, and masonry.' },
      { step: '04', title: 'Finishing & Handover', description: 'MEP fit-outs, painting, inspection checklist, and key handover.' },
    ],
    faqs: [
      {
        question: 'Do you handle both planning and construction together?',
        answer: 'Yes. LAVINS offers architectural planning, surveying, structural construction, and interior execution under one roof.',
      },
      {
        question: 'Which locations do you cover for residential builds?',
        answer: 'We execute projects across Tirunelveli, Thoothukudi (Tuticorin), and Nagercoil.',
      },
    ],
    relatedProjectSlugs: ['contemporary-courtyard-villa-concept', 'urban-duplex-residence-concept'],
    order: 1,
  },
  {
    number: '02',
    slug: 'commercial-building-construction',
    title: 'Commercial Building Construction',
    shortDescription:
      'Functional retail, office, and mixed-use commercial structures designed for efficiency, safety, and brand presence.',
    introduction:
      'We construct commercial buildings that balance structural span efficiency, facade aesthetics, parking circulation, and long-term maintenance economy for growing businesses in southern Tamil Nadu.',
    heroImage: '/images/service-commercial.png',
    scopeOfWork: [
      'Commercial floor-plate optimization and structural grid design',
      'High-load RCC slabs, lift shafts, and fire-safety compliance provisions',
      'Contemporary glass, ACP, or architectural concrete facades',
      'Three-phase electrical distribution and HVAC readiness',
    ],
    benefits: [
      'Optimized usable floor area and clear structural spans',
      'Modern street-facing architectural identity',
      'Scheduled milestone delivery to support business launch timelines',
    ],
    executionProcess: [
      { step: '01', title: 'Feasibility & Space Study', description: 'Evaluating commercial frontage, setbacks, and floor utilization.' },
      { step: '02', title: 'Structural Engineering', description: 'Column-free span planning and load calculations.' },
      { step: '03', title: 'Core & Shell Build', description: 'Rapid RCC execution with strict curing and quality checks.' },
      { step: '04', title: 'Facade & MEP Readiness', description: 'Glazing, utilities, and commercial handover.' },
    ],
    faqs: [
      {
        question: 'Can you build mixed-use ground-floor retail with upper residences?',
        answer: 'Yes, we design and execute mixed-use buildings tailored to commercial ground levels and private upper floors.',
      },
    ],
    relatedProjectSlugs: ['modern-commercial-atrium-concept'],
    order: 2,
  },
  {
    number: '03',
    slug: 'interior-design-and-execution',
    title: 'Interior Design & Execution',
    shortDescription:
      'Bespoke residential and office interiors uniting spatial elegance, modular craftsmanship, and ambient lighting.',
    introduction:
      'Our interior design division transforms bare structural shells into calm, refined living and working environments—covering modular kitchens, wardrobes, false ceilings, bespoke joinery, and material curation.',
    heroImage: '/images/service-interiors.png',
    scopeOfWork: [
      '3D interior visualization and material mood boards',
      'Modular kitchens with soft-close hardware and stone countertops',
      'Custom wardrobes, TV units, and storage wall systems',
      'Gypsum/wooden false ceilings with layered architectural lighting',
    ],
    benefits: [
      'Seamless coordination between civil work and interior fit-outs',
      'Durable moisture-resistant boards and factory-grade finishes',
      'Cohesive color, texture, and lighting harmony across every room',
    ],
    executionProcess: [
      { step: '01', title: 'Space Audit & Concept', description: 'Laser measurements, lifestyle mapping, and material selection.' },
      { step: '02', title: '3D Visualization', description: 'Interactive previews of finishes, lighting, and cabinetry.' },
      { step: '03', title: 'Fabrication & Civil Prep', description: 'Electrical, false ceiling, and precision joinery crafting.' },
      { step: '04', title: 'Installation & Styling', description: 'Hardware fitting, lighting calibration, and deep cleaning.' },
    ],
    faqs: [
      {
        question: 'Do you take up interior-only projects for completed apartments or homes?',
        answer: 'Yes, we undertake standalone interior design and execution projects as well as integrated build-plus-interior packages.',
      },
    ],
    relatedProjectSlugs: ['minimalist-living-modular-interior-concept'],
    order: 3,
  },
  {
    number: '04',
    slug: 'architectural-planning-and-design',
    title: 'Architectural Planning & Design',
    shortDescription:
      'Thoughtful 2D floor plans, 3D elevations, and Vastu-conscious spatial planning grounded in engineering logic.',
    introduction:
      'Great buildings start with disciplined planning. We prepare detailed architectural floor plans, elevation studies, 3D visualizations, and working construction drawings that maximize ventilation, privacy, and buildability.',
    heroImage: '/images/service-planning.png',
    scopeOfWork: [
      '2D conceptual & working floor plans with furniture layouts',
      '3D exterior elevation modeling and material studies',
      'Cross-ventilation, solar orientation, and Vastu alignment options',
      'Structural, electrical, and plumbing working drawing sets',
    ],
    benefits: [
      'Eliminate costly on-site rework through accurate pre-construction blueprints',
      'Visualize your home in 3D before a single brick is laid',
      'Clear dimensional clarity for contractors and approvals',
    ],
    executionProcess: [
      { step: '01', title: 'Site & Program Brief', description: 'Collecting survey data, road access, and room requirements.' },
      { step: '02', title: 'Concept Floor Plans', description: 'Iterative spatial zoning and circulation refinement.' },
      { step: '03', title: '3D Elevation & Massing', description: 'Material composition, balconies, and facade proportioning.' },
      { step: '04', title: 'Working Drawings', description: 'Dimensioned architectural and structural execution sheets.' },
    ],
    faqs: [
      {
        question: 'Can I preview material options before construction starts?',
        answer: 'Yes, our 3D Experience and visualization workflows allow you to review architectural massing and finishes upfront.',
      },
    ],
    relatedProjectSlugs: ['contemporary-courtyard-villa-concept'],
    order: 4,
  },
  {
    number: '05',
    slug: 'land-surveying-services',
    title: 'Land Surveying Services',
    shortDescription:
      'Precision boundary demarcation, plot measurement, contour mapping, and site layout marking before construction.',
    introduction:
      'Every reliable construction begins with exact site geometry. LAVINS provides accurate land surveying and center-line marking services so plot boundaries, setbacks, and structural axes are established with confidence.',
    heroImage: '/images/service-surveying.png',
    scopeOfWork: [
      'Plot boundary verification and area measurement',
      'Topographical level and contour surveying',
      'Building center-line and column grid marking on site',
      'Road-level reference and drainage slope planning',
    ],
    benefits: [
      'Prevents boundary disputes and setback miscalculations',
      'Ensures accurate column alignment during excavation',
      'Provides reliable baseline data for architectural planning',
    ],
    executionProcess: [
      { step: '01', title: 'Document Review', description: 'Cross-checking FMB/patta dimensions with site conditions.' },
      { step: '02', title: 'Field Measurement', description: 'High-precision boundary and elevation readings.' },
      { step: '03', title: 'CAD Survey Drawing', description: 'Accurate digital plot map with levels and diagonals.' },
      { step: '04', title: 'Site Demarcation', description: 'Physical boundary pegs and foundation grid marking.' },
    ],
    faqs: [
      {
        question: 'Why is land surveying recommended before architectural planning?',
        answer: 'Actual site dimensions and diagonals often differ slightly from paper records; surveying prevents design mismatches.',
      },
    ],
    relatedProjectSlugs: ['coastal-breeze-3bhk-concept'],
    order: 5,
  },
  {
    number: '06',
    slug: 'building-renovation-and-remodelling',
    title: 'Building Renovation & Remodelling',
    shortDescription:
      'Structural upgrades, facade modernization, spatial reconfiguration, and interior renewal for existing properties.',
    introduction:
      'Whether modernizing a heritage family residence or reconfiguring an older commercial space, we execute structural strengthening, facade upgrades, waterproofing remediation, and contemporary interior transformations.',
    heroImage: '/images/service-renovation.png',
    scopeOfWork: [
      'Structural assessment and load-bearing modification planning',
      'Wall reconfiguration, extension additions, and staircase upgrades',
      'Terrace waterproofing, plumbing rewiring, and electrical modernization',
      'Complete exterior facade and interior refresh',
    ],
    benefits: [
      'Extends the lifespan and comfort of existing buildings',
      'Brings natural light and modern functionality into older layouts',
      'Managed dust, safety, and phased execution',
    ],
    executionProcess: [
      { step: '01', title: 'Site Inspection', description: 'Assessing structural health, dampness, and utility condition.' },
      { step: '02', title: 'Remodel Blueprint', description: 'Designing safe alterations and upgraded layouts.' },
      { step: '03', title: 'Controlled Execution', description: 'Careful dismantling, strengthening, and civil upgrades.' },
      { step: '04', title: 'Modern Finishing', description: 'New surfaces, fixtures, lighting, and quality checks.' },
    ],
    faqs: [
      {
        question: 'Can an existing single-storey house be upgraded with a new upper floor?',
        answer: 'After inspecting the existing foundation and column capacity, we design appropriate structural strengthening or extensions.',
      },
    ],
    relatedProjectSlugs: ['urban-duplex-residence-concept'],
    order: 6,
  },
  {
    number: '07',
    slug: 'turnkey-construction-solutions',
    title: 'Turnkey Construction Solutions',
    shortDescription:
      'Complete design-to-handover construction management with unified engineering, procurement, and interior delivery.',
    introduction:
      'Designed for busy homeowners and NRIs, our turnkey model puts surveying, architecture, material procurement, site supervision, and interior finishing under one disciplined project schedule.',
    heroImage: '/images/service-turnkey.png',
    scopeOfWork: [
      'End-to-end project management from survey to key handover',
      'Material scheduling, vendor coordination, and site engineering',
      'Weekly progress reporting with photographic documentation',
      'Integrated civil construction and interior fit-out',
    ],
    benefits: [
      'Zero hassle of coordinating separate surveyors, contractors, and carpenters',
      'Predictable milestone tracking and single-point responsibility',
      'Consistent architectural quality from exterior envelope to interior joinery',
    ],
    executionProcess: [
      { step: '01', title: 'Fixed Scope & Spec', description: 'Clear specification sheet covering materials and deliverables.' },
      { step: '02', title: 'Design Freeze', description: 'Signed-off plans, 3D views, and construction schedule.' },
      { step: '03', title: 'Managed Build', description: 'Dedicated engineering oversight through every stage.' },
      { step: '04', title: 'Ready-to-Move Handover', description: 'Deep-cleaned home ready for occupancy.' },
    ],
    faqs: [
      {
        question: 'Do you support clients living outside Tamil Nadu or abroad?',
        answer: 'Yes. Turnkey execution with structured milestone updates makes it straightforward for outstation and NRI homeowners.',
      },
    ],
    relatedProjectSlugs: ['contemporary-courtyard-villa-concept'],
    order: 7,
  },
  {
    number: '08',
    slug: 'villas-and-duplex-houses',
    title: 'Villas and Duplex Houses',
    shortDescription:
      'Signature two-storey luxury villas and double-height duplex homes crafted with warm timber, stone, and glass.',
    introduction:
      'Our flagship villa and duplex residences combine South Indian tropical responsiveness—deep overhangs, cross-ventilated living volumes, landscaped courtyards—with crisp contemporary architectural geometry.',
    heroImage: '/images/service-villas.png',
    scopeOfWork: [
      'Custom double-height living spaces and cantilevered glass balconies',
      'Natural wood cladding, exposed concrete accents, and stone facades',
      'Integrated landscaping, compound wall, and driveway design',
      'Luxury master suites, modular kitchens, and terrace lounges',
    ],
    benefits: [
      'Distinctive architectural presence tailored to your plot',
      'Indoor-outdoor flow with shaded terraces and courtyard gardens',
      'Premium structural and interior execution by one cohesive team',
    ],
    executionProcess: [
      { step: '01', title: 'Architectural Visioning', description: 'Lifestyle brief, site orientation, and spatial massing.' },
      { step: '02', title: '3D Villa Modeling', description: 'Day/night lighting and material elevation studies.' },
      { step: '03', title: 'Precision Construction', description: 'Cantilever detailing, glazing prep, and quality curing.' },
      { step: '04', title: 'Landscape & Handover', description: 'Exterior lighting, garden work, and final walkthrough.' },
    ],
    faqs: [
      {
        question: 'Can the 3D villa shown on your homepage be customized for my plot size?',
        answer: 'Yes, every villa design is adapted to your exact plot dimensions, road orientation, and room requirements.',
      },
    ],
    relatedProjectSlugs: ['contemporary-courtyard-villa-concept', 'urban-duplex-residence-concept'],
    order: 8,
  },
];

// Clearly labeled architectural Concept Designs (never fabricating completed client names/projects)
const PROJECTS_SEED = [
  {
    title: 'Contemporary Courtyard Villa (Concept Design)',
    slug: 'contemporary-courtyard-villa-concept',
    category: 'Villas',
    bhk: '4 BHK',
    location: 'Tirunelveli',
    status: 'Concept Design',
    isConceptDesign: true,
    buildingType: 'Two-Storey Luxury Villa Concept',
    builtUpArea: '3,200 Sq. Ft. (Concept)',
    plotArea: '4,200 Sq. Ft. (Concept)',
    floors: 'G + 1',
    summary:
      'An architectural concept design featuring warm timber soffits, cantilevered glass balconies, and tropical cross-ventilation tailored for Tirunelveli.',
    overview:
      'Note: This entry is a demonstration architectural concept render created by LAVINS Constructions & Interiors to illustrate our two-storey contemporary South Indian villa design language. Specifications can be customized to client plot dimensions.',
    specifications: [
      { label: 'Classification', value: 'Architectural 3D Concept Design' },
      { label: 'Configuration', value: '4 BHK Two-Storey Villa' },
      { label: 'Primary Materials', value: 'White Stucco, Natural Teak Panels, Toughened Glass' },
      { label: 'Target Region', value: 'Tirunelveli' },
    ],
    heroImage: '/images/project-villa-concept.png',
    galleryImages: ['/images/project-villa-concept.png', '/images/service-villas.png'],
    floorPlans: [],
    beforeAfter: {
      beforeImage: '/images/concept-plot-before.png',
      afterImage: '/images/project-villa-concept.png',
    },
    glbModelUrl: 'procedural:hero-villa',
    constructionProgress: {
      percentage: 100,
      stage: 'Concept 3D Visualization',
    },
    featured: true,
    order: 1,
  },
  {
    title: 'Urban Duplex Residence (Concept Design)',
    slug: 'urban-duplex-residence-concept',
    category: 'Duplex Houses',
    bhk: '3 BHK',
    location: 'Thoothukudi',
    status: 'Concept Design',
    isConceptDesign: true,
    buildingType: 'Double-Height Duplex Concept',
    builtUpArea: '2,450 Sq. Ft. (Concept)',
    plotArea: '2,400 Sq. Ft. (Concept)',
    floors: 'G + 1',
    summary:
      'A compact urban duplex concept integrating coastal wind orientation, shaded pergolas, and a double-height living core for Thoothukudi.',
    overview:
      'Note: This entry is an illustrative architectural concept design showcasing space-efficient duplex planning for urban residential plots in Thoothukudi.',
    specifications: [
      { label: 'Classification', value: 'Architectural 3D Concept Design' },
      { label: 'Configuration', value: '3 BHK Urban Duplex' },
      { label: 'Primary Materials', value: 'Exposed Concrete, Weather-Shield White, Timber Louvers' },
      { label: 'Target Region', value: 'Thoothukudi' },
    ],
    heroImage: '/images/project-duplex-concept.png',
    galleryImages: ['/images/project-duplex-concept.png', '/images/service-residential.png'],
    floorPlans: [],
    beforeAfter: {
      beforeImage: '/images/concept-plot-before.png',
      afterImage: '/images/project-duplex-concept.png',
    },
    glbModelUrl: 'procedural:hero-villa',
    constructionProgress: {
      percentage: 100,
      stage: 'Concept 3D Visualization',
    },
    featured: true,
    order: 2,
  },
  {
    title: 'Coastal Breeze Residence (Concept Design)',
    slug: 'coastal-breeze-3bhk-concept',
    category: 'Residential',
    bhk: '3 BHK',
    location: 'Nagercoil',
    status: 'Concept Design',
    isConceptDesign: true,
    buildingType: 'Tropical Contemporary Home Concept',
    builtUpArea: '2,100 Sq. Ft. (Concept)',
    plotArea: '3,000 Sq. Ft. (Concept)',
    floors: 'G + 1',
    summary:
      'Designed around Nagercoil’s lush greenery and monsoon rains with sloped overhang accents, deep verandahs, and natural stone plinths.',
    overview:
      'Note: This entry is a concept design showcasing climate-responsive residential architecture suited for Nagercoil and Kanyakumari belt conditions.',
    specifications: [
      { label: 'Classification', value: 'Architectural 3D Concept Design' },
      { label: 'Configuration', value: '3 BHK Independent Residence' },
      { label: 'Primary Materials', value: 'Granite Plinth, Lime-White Facade, Treated Wood' },
      { label: 'Target Region', value: 'Nagercoil' },
    ],
    heroImage: '/images/service-residential.png',
    galleryImages: ['/images/service-residential.png', '/images/service-planning.png'],
    floorPlans: [],
    beforeAfter: {
      beforeImage: '/images/concept-plot-before.png',
      afterImage: '/images/service-residential.png',
    },
    glbModelUrl: 'procedural:hero-villa',
    constructionProgress: {
      percentage: 100,
      stage: 'Concept 3D Visualization',
    },
    featured: true,
    order: 3,
  },
  {
    title: 'Modern Commercial Atrium (Concept Design)',
    slug: 'modern-commercial-atrium-concept',
    category: 'Commercial',
    bhk: 'N/A',
    location: 'Tirunelveli',
    status: 'Concept Design',
    isConceptDesign: true,
    buildingType: 'Mixed-Use Commercial Concept',
    builtUpArea: '5,600 Sq. Ft. (Concept)',
    plotArea: '3,600 Sq. Ft. (Concept)',
    floors: 'G + 2',
    summary:
      'A sleek commercial retail and office building concept featuring structural glazing, crisp architectural fins, and brand-red accent detailing.',
    overview:
      'Note: This entry is a demonstration commercial concept created to highlight structural span planning and facade execution capabilities.',
    specifications: [
      { label: 'Classification', value: 'Architectural 3D Concept Design' },
      { label: 'Configuration', value: 'G + 2 Commercial Retail & Office' },
      { label: 'Primary Materials', value: 'Curtain Glazing, Architectural Concrete, Metal Louvers' },
      { label: 'Target Region', value: 'Tirunelveli' },
    ],
    heroImage: '/images/service-commercial.png',
    galleryImages: ['/images/service-commercial.png'],
    floorPlans: [],
    beforeAfter: {
      beforeImage: '/images/concept-plot-before.png',
      afterImage: '/images/service-commercial.png',
    },
    glbModelUrl: '',
    constructionProgress: {
      percentage: 100,
      stage: 'Concept 3D Visualization',
    },
    featured: true,
    order: 4,
  },
  {
    title: 'Minimalist Living & Modular Interior (Concept Design)',
    slug: 'minimalist-living-modular-interior-concept',
    category: 'Interior Designs',
    bhk: '4 BHK',
    location: 'Nagercoil',
    status: 'Concept Design',
    isConceptDesign: true,
    buildingType: 'Full-Home Interior Concept',
    builtUpArea: '2,800 Sq. Ft. (Concept)',
    plotArea: 'N/A',
    floors: 'Interior Package',
    summary:
      'Warm walnut millwork, white marble flooring, recessed cove lighting, and a matte-finish modular kitchen designed as an integrated interior concept.',
    overview:
      'Note: This entry is a concept interior study illustrating LAVINS material palettes, false ceiling lighting, and custom joinery standards.',
    specifications: [
      { label: 'Classification', value: 'Interior 3D Concept Design' },
      { label: 'Spaces Covered', value: 'Living, Dining, Kitchen, Master Suite' },
      { label: 'Primary Materials', value: 'Walnut Veneer, White Marble, Matte Black Hardware' },
      { label: 'Target Region', value: 'Nagercoil' },
    ],
    heroImage: '/images/service-interiors.png',
    galleryImages: ['/images/service-interiors.png', '/images/interior-kitchen-concept.png'],
    floorPlans: [],
    beforeAfter: {
      beforeImage: '/images/interior-shell-before.png',
      afterImage: '/images/service-interiors.png',
    },
    glbModelUrl: 'procedural:interior-room',
    constructionProgress: {
      percentage: 100,
      stage: 'Interior Concept Visualization',
    },
    featured: false,
    order: 5,
  },
  {
    title: 'Compact 2 BHK Starter Home (Concept Design)',
    slug: 'compact-2bhk-starter-home-concept',
    category: 'Residential',
    bhk: '2 BHK',
    location: 'Thoothukudi',
    status: 'Concept Design',
    isConceptDesign: true,
    buildingType: 'Single-Storey Modern Home Concept',
    builtUpArea: '1,250 Sq. Ft. (Concept)',
    plotArea: '1,800 Sq. Ft. (Concept)',
    floors: 'Ground Floor',
    summary:
      'An efficient 2 BHK single-storey architectural concept maximizing living space, natural cross-breeze, and future vertical expansion readiness.',
    overview:
      'Note: This entry is a concept design crafted for compact plots seeking cost-effective, high-craft construction.',
    specifications: [
      { label: 'Classification', value: 'Architectural 3D Concept Design' },
      { label: 'Configuration', value: '2 BHK Ground Floor (Expandable to G+1)' },
      { label: 'Target Region', value: 'Thoothukudi' },
    ],
    heroImage: '/images/service-planning.png',
    galleryImages: ['/images/service-planning.png'],
    floorPlans: [],
    beforeAfter: {
      beforeImage: '/images/concept-plot-before.png',
      afterImage: '/images/service-planning.png',
    },
    glbModelUrl: '',
    constructionProgress: {
      percentage: 100,
      stage: 'Concept 3D Visualization',
    },
    featured: false,
    order: 6,
  },
  {
    title: 'Grand 5 BHK Estate Residence (Concept Design)',
    slug: 'grand-5bhk-estate-residence-concept',
    category: 'Villas',
    bhk: '5 BHK',
    location: 'Tirunelveli',
    status: 'Concept Design',
    isConceptDesign: true,
    buildingType: 'Luxury Estate Villa Concept',
    builtUpArea: '4,600 Sq. Ft. (Concept)',
    plotArea: '6,000 Sq. Ft. (Concept)',
    floors: 'G + 1 + Terrace Lounge',
    summary:
      'An expansive 5 BHK architectural concept combining private guest suites, double-height foyer, landscaped lawn, and panoramic glass terraces.',
    overview:
      'Note: This entry is an architectural concept visualization demonstrating large-plot luxury residential design.',
    specifications: [
      { label: 'Classification', value: 'Architectural 3D Concept Design' },
      { label: 'Configuration', value: '5 BHK Luxury Villa' },
      { label: 'Target Region', value: 'Tirunelveli' },
    ],
    heroImage: '/images/service-villas.png',
    galleryImages: ['/images/service-villas.png', '/images/project-villa-concept.png'],
    floorPlans: [],
    beforeAfter: {
      beforeImage: '/images/concept-plot-before.png',
      afterImage: '/images/service-villas.png',
    },
    glbModelUrl: 'procedural:hero-villa',
    constructionProgress: {
      percentage: 100,
      stage: 'Concept 3D Visualization',
    },
    featured: false,
    order: 7,
  },
];

const INTERIORS_SEED = [
  {
    title: 'Contemporary Living Lounge (Concept)',
    slug: 'contemporary-living-lounge-concept',
    category: 'Living Room',
    description: 'Open-plan living room featuring natural timber panelling, recessed linear cove lighting, and marble flooring.',
    defaultMaterials: { wall: 'Ivory', floor: 'White marble', furniture: 'Natural wood', lightingMode: 'day' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/service-interiors.png',
    isConceptDesign: true,
    featured: true,
    order: 1,
  },
  {
    title: 'Serene Master Bedroom Suite (Concept)',
    slug: 'serene-master-bedroom-concept',
    category: 'Bedroom',
    description: 'Warm walnut headboard panelling, concealed drapery lighting, and clutter-free built-in storage.',
    defaultMaterials: { wall: 'Beige', floor: 'Natural wood', furniture: 'Walnut', lightingMode: 'warm' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/interior-bedroom-concept.png',
    isConceptDesign: true,
    featured: true,
    order: 2,
  },
  {
    title: 'Island Modular Kitchen (Concept)',
    slug: 'island-modular-kitchen-concept',
    category: 'Modular Kitchen',
    description: 'Ergonomic L-and-island layout combining matte cabinetry, quartz prep surfaces, and integrated task lighting.',
    defaultMaterials: { wall: 'Ivory', floor: 'Grey concrete', furniture: 'Matte black', lightingMode: 'day' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/interior-kitchen-concept.png',
    isConceptDesign: true,
    featured: true,
    order: 3,
  },
  {
    title: 'Architectural Dining Pavilion (Concept)',
    slug: 'architectural-dining-concept',
    category: 'Dining Room',
    description: 'Six-seater solid wood dining space anchored by warm pendant lighting and a stone feature wall.',
    defaultMaterials: { wall: 'Beige', floor: 'White marble', furniture: 'Walnut', lightingMode: 'warm' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/service-interiors.png',
    isConceptDesign: true,
    featured: false,
    order: 4,
  },
  {
    title: 'Fluted Timber TV Console Wall (Concept)',
    slug: 'fluted-timber-tv-unit-concept',
    category: 'TV Unit',
    description: 'Full-height fluted wood and marble media wall with hidden cable routing and floating lower credenza.',
    defaultMaterials: { wall: 'Grey concrete', floor: 'White marble', furniture: 'Walnut', lightingMode: 'warm' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/service-interiors.png',
    isConceptDesign: true,
    featured: false,
    order: 5,
  },
  {
    title: 'Floor-to-Ceiling Minimalist Wardrobe (Concept)',
    slug: 'minimalist-wardrobe-concept',
    category: 'Wardrobe',
    description: 'Sleek handle-less wardrobe system with integrated sensor lighting and internal organizer modules.',
    defaultMaterials: { wall: 'Ivory', floor: 'Natural wood', furniture: 'Beige', lightingMode: 'day' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/interior-bedroom-concept.png',
    isConceptDesign: true,
    featured: false,
    order: 6,
  },
  {
    title: 'Linear Cove False Ceiling (Concept)',
    slug: 'linear-cove-false-ceiling-concept',
    category: 'False Ceiling',
    description: 'Clean recessed gypsum ceiling planes with warm indirect perimeter glow and architectural spotlights.',
    defaultMaterials: { wall: 'Ivory', floor: 'White marble', furniture: 'Natural wood', lightingMode: 'night' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/service-interiors.png',
    isConceptDesign: true,
    featured: false,
    order: 7,
  },
  {
    title: 'Spa-Inspired Stone Bathroom (Concept)',
    slug: 'spa-stone-bathroom-concept',
    category: 'Bathroom',
    description: 'Large-format stone tiles, frameless glass shower enclosure, and backlit vanity mirror.',
    defaultMaterials: { wall: 'White marble', floor: 'Grey concrete', furniture: 'Matte black', lightingMode: 'warm' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/interior-bathroom-concept.png',
    isConceptDesign: true,
    featured: false,
    order: 8,
  },
  {
    title: 'Executive Studio Office Interior (Concept)',
    slug: 'executive-office-interior-concept',
    category: 'Office Interiors',
    description: 'Acoustic wood slats, ergonomic desk joinery, and glare-free daylight control for modern workplaces.',
    defaultMaterials: { wall: 'Grey concrete', floor: 'Grey concrete', furniture: 'Natural wood', lightingMode: 'day' },
    beforeImage: '/images/interior-shell-before.png',
    afterImage: '/images/service-commercial.png',
    isConceptDesign: true,
    featured: false,
    order: 9,
  },
];

const GALLERY_SEED = [
  {
    title: 'South Indian Contemporary Villa — Day Elevation (Concept)',
    category: '3D Concepts',
    location: 'Tirunelveli',
    imageUrl: '/images/project-villa-concept.png',
    caption: 'Architectural 3D concept visualization featuring timber panels and cantilevered glass balcony.',
    isConceptDesign: true,
    order: 1,
  },
  {
    title: 'Double-Height Urban Duplex Study (Concept)',
    category: 'Exterior',
    location: 'Thoothukudi',
    imageUrl: '/images/project-duplex-concept.png',
    caption: 'Concept exterior massing engineered for coastal natural ventilation.',
    isConceptDesign: true,
    order: 2,
  },
  {
    title: 'Warm Timber & Marble Living Room (Concept)',
    category: 'Interiors',
    location: 'Nagercoil',
    imageUrl: '/images/service-interiors.png',
    caption: 'Concept interior living composition with recessed cove lighting.',
    isConceptDesign: true,
    order: 3,
  },
  {
    title: 'Modular Island Kitchen Finish Study (Concept)',
    category: 'Interiors',
    location: 'Tirunelveli',
    imageUrl: '/images/interior-kitchen-concept.png',
    caption: 'Matte cabinetry paired with stone island worktop.',
    isConceptDesign: true,
    order: 4,
  },
  {
    title: 'Structural RCC Framing & Site Precision',
    category: 'Construction',
    location: 'Tirunelveli',
    imageUrl: '/images/service-turnkey.png',
    caption: 'Architectural representation of precision structural column and slab execution.',
    isConceptDesign: true,
    order: 5,
  },
  {
    title: 'Boundary & Contour Land Surveying',
    category: 'Surveying',
    location: 'Thoothukudi',
    imageUrl: '/images/service-surveying.png',
    caption: 'Plot demarcation and topographical level verification prior to excavation.',
    isConceptDesign: true,
    order: 6,
  },
];

const MODELS_SEED = [
  {
    name: 'Luxury South Indian Two-Storey Villa',
    slug: 'hero-south-indian-villa',
    category: 'Hero Villa',
    sourceType: 'procedural',
    modelUrl: 'procedural:hero-villa',
    dracoCompressed: true,
    thumbnailUrl: '/images/project-villa-concept.png',
    description: 'Interactive procedural 3D architectural villa with day/night lighting, glass balconies, and timber panels.',
    isDefaultHero: true,
    isDefaultSequence: false,
  },
  {
    name: '7-Stage Construction Sequence Villa',
    slug: 'seven-stage-construction-villa',
    category: 'Construction Sequence',
    sourceType: 'procedural',
    modelUrl: 'procedural:construction-sequence',
    dracoCompressed: true,
    thumbnailUrl: '/images/service-turnkey.png',
    description: 'Layered 3D building geometry animating from surveyed plot to foundation, structure, exterior, interior, and evening handover.',
    isDefaultHero: false,
    isDefaultSequence: true,
  },
  {
    name: 'Interactive 360° Interior Living Suite',
    slug: 'interactive-interior-living-suite',
    category: 'Interior Room',
    sourceType: 'procedural',
    modelUrl: 'procedural:interior-room',
    dracoCompressed: true,
    thumbnailUrl: '/images/service-interiors.png',
    description: 'Real-time PBR interior room supporting wall color, flooring, furniture finish, and lighting mode switching.',
    isDefaultHero: false,
    isDefaultSequence: false,
  },
];

export async function ensureSeeded() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@lavinsconstructions.local').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe@Lavins2026';
  const adminName = process.env.ADMIN_NAME || 'LAVINS Administrator';

  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUser.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
    });
    console.log(`[Seed] Created initial admin account (${adminEmail})`);
  }

  const envPhone = (process.env.PH_NUMBER || '').trim();
  const envWhatsapp = (process.env.WHATSAPP_NUMBER || envPhone).trim();

  const existingSettings = await SiteSettings.findOne({ key: 'singleton' });
  if (!existingSettings) {
    await SiteSettings.create({
      key: 'singleton',
      contact: {
        phone: envPhone,
        whatsapp: envWhatsapp,
      },
    });
    console.log('[Seed] Created default SiteSettings');
  } else if (!existingSettings.contact?.phone && envPhone) {
    existingSettings.contact.phone = envPhone;
    if (!existingSettings.contact.whatsapp && envWhatsapp) {
      existingSettings.contact.whatsapp = envWhatsapp;
    }
    await existingSettings.save();
    console.log('[Seed] Synced contact phone from environment into SiteSettings');
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(SERVICES_SEED);
    console.log(`[Seed] Inserted ${SERVICES_SEED.length} services`);
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(PROJECTS_SEED);
    console.log(`[Seed] Inserted ${PROJECTS_SEED.length} concept projects`);
  }

  if ((await InteriorDesign.countDocuments()) === 0) {
    await InteriorDesign.insertMany(INTERIORS_SEED);
    console.log(`[Seed] Inserted ${INTERIORS_SEED.length} interior designs`);
  }

  if ((await GalleryItem.countDocuments()) === 0) {
    await GalleryItem.insertMany(GALLERY_SEED);
    console.log(`[Seed] Inserted ${GALLERY_SEED.length} gallery items`);
  }

  if ((await Model3D.countDocuments()) === 0) {
    await Model3D.insertMany(MODELS_SEED);
    console.log(`[Seed] Inserted ${MODELS_SEED.length} 3D model definitions`);
  }
}

const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  (async () => {
    try {
      await connectDB();
      await ensureSeeded();
      await disconnectDB();
      console.log('[Seed] Completed successfully.');
      process.exit(0);
    } catch (err) {
      console.error('[Seed] Failed:', err);
      process.exit(1);
    }
  })();
}
