import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'singleton', unique: true },
    stats: {
      establishedYear: { type: Number, default: 2015 },
      yearsExperience: { type: Number, default: 11 },
      housesCompleted: { type: Number, default: 102 },
      projectsCompleted: { type: Number, default: 10 },
      ongoingProjects: { type: Number, default: 7 },
    },
    contact: {
      email: { type: String, default: 'Lavinsconstruction@gmail.com' },
      phone: { type: String, default: '' },
      whatsapp: { type: String, default: '' },
      address: { type: String, default: '' },
      businessHours: { type: String, default: '' },
      googleMapsEmbedUrl: { type: String, default: '' },
      serviceLocations: {
        type: [String],
        default: ['Tirunelveli', 'Thoothukudi', 'Nagercoil'],
      },
    },
    social: {
      instagram: { type: String, default: 'https://www.instagram.com/lavins_construction/' },
      facebook: { type: String, default: 'https://www.facebook.com/LavinsConstructions' },
    },
    seo: {
      defaultTitle: {
        type: String,
        default: 'LAVINS Constructions & Interiors | Builders in Tirunelveli, Thoothukudi & Nagercoil',
      },
      defaultDescription: {
        type: String,
        default:
          'Established in 2015 with 11+ years of experience and 102 houses completed. Architectural planning, residential & commercial construction, interior design, and land surveying across Tirunelveli, Thoothukudi, and Nagercoil.',
      },
      keywords: {
        type: [String],
        default: [
          'Construction Company in Tirunelveli',
          'Builders in Tirunelveli',
          'Construction Company in Thoothukudi',
          'Builders in Nagercoil',
          'Interior Designers in Tirunelveli',
          'Residential Construction in Tamil Nadu',
          'Luxury Villa Construction',
          'Turnkey Construction Services',
          'Land Surveying Services',
          'Modular Kitchen Designers',
        ],
      },
      ogImage: { type: String, default: '/images/hero-villa-concept.png' },
    },
  },
  { timestamps: true }
);

export default mongoose.model('SiteSettings', siteSettingsSchema);
