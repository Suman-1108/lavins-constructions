import mongoose from 'mongoose';

const uploadedDocSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true },
    url: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
  },
  { _id: false }
);

const enquirySchema = new mongoose.Schema(
  {
    enquiryId: { type: String, required: true, unique: true, index: true },
    type: { type: String, enum: ['quote', 'contact'], default: 'quote' },
    personalInfo: {
      fullName: { type: String, required: true, trim: true },
      mobile: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true },
    },
    projectInfo: {
      location: { type: String, default: '' },
      serviceRequired: { type: String, default: '' },
      propertyType: { type: String, default: '' },
      constructionType: { type: String, default: '' },
      floors: { type: String, default: '' },
      bhk: { type: String, default: '' },
      plotArea: { type: String, default: '' },
      builtUpArea: { type: String, default: '' },
    },
    budgetTimeline: {
      budgetInr: { type: String, default: '' },
      expectedStartDate: { type: String, default: '' },
      preferredCompletionDate: { type: String, default: '' },
      additionalRequirements: { type: String, default: '' },
    },
    documents: { type: [uploadedDocSchema], default: [] },
    subject: { type: String, default: '' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: [
        'New',
        'Contacted',
        'Follow-up',
        'Site Visit Scheduled',
        'Quotation Sent',
        'Converted',
        'Closed',
      ],
      default: 'New',
      index: true,
    },
    adminNotes: { type: String, default: '' },
    consentAccepted: { type: Boolean, required: true, default: true },
    ipAddress: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Enquiry', enquirySchema);
