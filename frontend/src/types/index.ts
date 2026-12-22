export type LocationName = 'Tirunelveli' | 'Thoothukudi' | 'Nagercoil';

export interface ProjectSpecification {
  label: string;
  value: string;
}

export interface Project {
  _id?: string;
  title: string;
  slug: string;
  category: 'Residential' | 'Commercial' | 'Villas' | 'Duplex Houses' | 'Interior Designs';
  bhk: '2 BHK' | '3 BHK' | '4 BHK' | '5 BHK' | 'N/A';
  location: LocationName;
  status: 'Completed' | 'Ongoing' | 'Concept Design';
  isConceptDesign: boolean;
  buildingType: string;
  builtUpArea: string;
  plotArea?: string;
  floors?: string;
  summary: string;
  overview: string;
  specifications: ProjectSpecification[];
  heroImage: string;
  galleryImages: string[];
  videos?: string[];
  floorPlans?: string[];
  beforeAfter?: {
    beforeImage?: string;
    afterImage?: string;
  };
  glbModelUrl?: string;
  constructionProgress?: {
    percentage: number;
    stage: string;
  };
  featured: boolean;
  order: number;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  _id?: string;
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  introduction: string;
  heroImage: string;
  scopeOfWork: string[];
  benefits: string[];
  executionProcess: ServiceStep[];
  faqs: ServiceFAQ[];
  relatedProjectSlugs?: string[];
  order: number;
  isActive?: boolean;
}

export type InteriorCategory =
  | 'Living Room'
  | 'Bedroom'
  | 'Modular Kitchen'
  | 'Dining Room'
  | 'TV Unit'
  | 'Wardrobe'
  | 'False Ceiling'
  | 'Bathroom'
  | 'Office Interiors';

export type MaterialFinish =
  | 'Natural wood'
  | 'Walnut'
  | 'White marble'
  | 'Grey concrete'
  | 'Matte black'
  | 'Beige'
  | 'Ivory';

export interface InteriorDesign {
  _id?: string;
  title: string;
  slug: string;
  category: InteriorCategory;
  description: string;
  defaultMaterials: {
    wall: string;
    floor: string;
    furniture: string;
    lightingMode: 'day' | 'warm' | 'night';
  };
  beforeImage?: string;
  afterImage: string;
  galleryImages?: string[];
  glbModelUrl?: string;
  isConceptDesign: boolean;
  featured: boolean;
  order: number;
}

export interface GalleryItem {
  _id?: string;
  title: string;
  category: 'Exterior' | 'Interiors' | 'Construction' | '3D Concepts' | 'Surveying';
  location: LocationName | 'Regional';
  mediaType?: 'image' | 'video';
  imageUrl: string;
  videoUrl?: string;
  caption?: string;
  isConceptDesign: boolean;
  order: number;
}

export interface Model3D {
  _id?: string;
  name: string;
  slug: string;
  category: 'Hero Villa' | 'Construction Sequence' | 'Interior Room' | 'Project Model';
  sourceType: 'procedural' | 'glb';
  modelUrl: string;
  dracoCompressed: boolean;
  thumbnailUrl?: string;
  description?: string;
  isDefaultHero: boolean;
  isDefaultSequence: boolean;
  isActive: boolean;
}

export interface SiteSettings {
  stats: {
    establishedYear: number;
    yearsExperience: number;
    housesCompleted: number;
    projectsCompleted: number;
    ongoingProjects: number;
  };
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    businessHours: string;
    googleMapsEmbedUrl: string;
    serviceLocations: string[];
  };
  social: {
    instagram: string;
    facebook: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    ogImage: string;
  };
}

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Follow-up'
  | 'Site Visit Scheduled'
  | 'Quotation Sent'
  | 'Converted'
  | 'Closed';

export interface Enquiry {
  _id: string;
  enquiryId: string;
  type: 'quote' | 'contact';
  personalInfo: {
    fullName: string;
    mobile: string;
    email: string;
  };
  projectInfo?: {
    location?: string;
    serviceRequired?: string;
    propertyType?: string;
    constructionType?: string;
    floors?: string;
    bhk?: string;
    plotArea?: string;
    builtUpArea?: string;
  };
  budgetTimeline?: {
    budgetInr?: string;
    expectedStartDate?: string;
    preferredCompletionDate?: string;
    additionalRequirements?: string;
  };
  documents?: {
    originalName: string;
    url: string;
    mimeType: string;
    size: number;
  }[];
  subject?: string;
  message?: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
}
