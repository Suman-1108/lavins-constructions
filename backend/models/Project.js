import mongoose from 'mongoose';

const specificationSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Residential', 'Commercial', 'Villas', 'Duplex Houses', 'Interior Designs'],
    },
    bhk: { type: String, enum: ['2 BHK', '3 BHK', '4 BHK', '5 BHK', 'N/A'], default: 'N/A' },
    location: { type: String, required: true, enum: ['Tirunelveli', 'Thoothukudi', 'Nagercoil'] },
    status: {
      type: String,
      required: true,
      enum: ['Completed', 'Ongoing', 'Concept Design'],
      default: 'Concept Design',
    },
    isConceptDesign: { type: Boolean, default: true },
    buildingType: { type: String, required: true, trim: true },
    builtUpArea: { type: String, required: true, trim: true },
    plotArea: { type: String, default: '', trim: true },
    floors: { type: String, default: '', trim: true },
    summary: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    specifications: { type: [specificationSchema], default: [] },
    heroImage: { type: String, required: true, trim: true },
    galleryImages: { type: [String], default: [] },
    videos: { type: [String], default: [] },
    floorPlans: { type: [String], default: [] },
    beforeAfter: {
      beforeImage: { type: String, default: '' },
      afterImage: { type: String, default: '' },
    },
    glbModelUrl: { type: String, default: '', trim: true },
    constructionProgress: {
      percentage: { type: Number, min: 0, max: 100, default: 100 },
      stage: { type: String, default: 'Architectural Concept' },
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ category: 1, location: 1, status: 1 });

export default mongoose.model('Project', projectSchema);
