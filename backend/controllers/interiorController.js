import InteriorDesign from '../models/InteriorDesign.js';

export async function listInteriors(req, res, next) {
  try {
    const { category } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    const interiors = await InteriorDesign.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    return res.json({ interiors });
  } catch (err) {
    return next(err);
  }
}

export async function createInterior(req, res, next) {
  try {
    const interior = await InteriorDesign.create(req.body);
    return res.status(201).json({ interior });
  } catch (err) {
    return next(err);
  }
}

export async function updateInterior(req, res, next) {
  try {
    const interior = await InteriorDesign.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!interior) {
      return res.status(404).json({ error: 'Interior design not found' });
    }
    return res.json({ interior });
  } catch (err) {
    return next(err);
  }
}

export async function deleteInterior(req, res, next) {
  try {
    const deleted = await InteriorDesign.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Interior design not found' });
    }
    return res.json({ message: 'Interior design deleted successfully' });
  } catch (err) {
    return next(err);
  }
}
