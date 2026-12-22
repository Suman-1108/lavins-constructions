import Model3D from '../models/Model3D.js';

export async function listModels(req, res, next) {
  try {
    const models = await Model3D.find({ isActive: true }).sort({ createdAt: -1 }).lean();
    return res.json({ models });
  } catch (err) {
    return next(err);
  }
}

export async function listAllModelsAdmin(req, res, next) {
  try {
    const models = await Model3D.find().sort({ createdAt: -1 }).lean();
    return res.json({ models });
  } catch (err) {
    return next(err);
  }
}

export async function createModel(req, res, next) {
  try {
    const model = await Model3D.create(req.body);
    return res.status(201).json({ model });
  } catch (err) {
    return next(err);
  }
}

export async function updateModel(req, res, next) {
  try {
    const model = await Model3D.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!model) {
      return res.status(404).json({ error: '3D model not found' });
    }
    return res.json({ model });
  } catch (err) {
    return next(err);
  }
}

export async function deleteModel(req, res, next) {
  try {
    const deleted = await Model3D.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: '3D model not found' });
    }
    return res.json({ message: '3D model deleted successfully' });
  } catch (err) {
    return next(err);
  }
}
