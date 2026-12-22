import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Exterior', 'Interiors', 'Construction', '3D Concepts', 'Surveying'],
    },
    location: {
      type: String,
      enum: ['Tirunelveli', 'Thoothukudi', 'Nagercoil', 'Regional'],
      default: 'Tirunelveli',
    },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    imageUrl: { type: String, required: true, trim: true },
    videoUrl: { type: String, default: '', trim: true },
    caption: { type: String, default: '', trim: true },
    isConceptDesign: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('GalleryItem', galleryItemSchema);
