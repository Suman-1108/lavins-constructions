import mongoose from 'mongoose';

const executionStepSchema = new mongoose.Schema(
  {
    step: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false }
);

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    introduction: { type: String, required: true, trim: true },
    heroImage: { type: String, required: true, trim: true },
    scopeOfWork: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    executionProcess: { type: [executionStepSchema], default: [] },
    faqs: { type: [faqSchema], default: [] },
    relatedProjectSlugs: { type: [String], default: [] },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
