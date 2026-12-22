import mongoose from 'mongoose';

const model3dSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Hero Villa', 'Construction Sequence', 'Interior Room', 'Project Model'],
    },
    sourceType: { type: String, enum: ['procedural', 'glb'], default: 'procedural' },
    modelUrl: { type: String, default: '', trim: true },
    dracoCompressed: { type: Boolean, default: true },
    thumbnailUrl: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    isDefaultHero: { type: Boolean, default: false },
    isDefaultSequence: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Model3D', model3dSchema);
