import GalleryItem from '../models/GalleryItem.js';

export async function listGallery(req, res, next) {
  try {
    const { category, location } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (location && location !== 'All') filter.location = location;
    const items = await GalleryItem.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    return res.json({ items });
  } catch (err) {
    return next(err);
  }
}

export async function createGalleryItem(req, res, next) {
  try {
    const item = await GalleryItem.create(req.body);
    return res.status(201).json({ item });
  } catch (err) {
    return next(err);
  }
}

export async function updateGalleryItem(req, res, next) {
  try {
    const item = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    return res.json({ item });
  } catch (err) {
    return next(err);
  }
}

export async function deleteGalleryItem(req, res, next) {
  try {
    const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    return res.json({ message: 'Gallery item deleted successfully' });
  } catch (err) {
    return next(err);
  }
}
