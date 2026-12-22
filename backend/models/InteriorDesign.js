import mongoose from 'mongoose';

const interiorDesignSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Living Room',
        'Bedroom',
        'Modular Kitchen',
        'Dining Room',
        'TV Unit',
        'Wardrobe',
        'False Ceiling',
        'Bathroom',
        'Office Interiors',
      ],
    },
    description: { type: String, required: true, trim: true },
    defaultMaterials: {
      wall: { type: String, default: 'Ivory' },
      floor: { type: String, default: 'White marble' },
      furniture: { type: String, default: 'Natural wood' },
      lightingMode: { type: String, enum: ['day', 'warm', 'night'], default: 'day' },
    },
    beforeImage: { type: String, default: '' },
    afterImage: { type: String, required: true },
    galleryImages: { type: [String], default: [] },
    glbModelUrl: { type: String, default: '' },
    isConceptDesign: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('InteriorDesign', interiorDesignSchema);
