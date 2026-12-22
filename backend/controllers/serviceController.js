import Service from '../models/Service.js';
import Project from '../models/Project.js';

export async function listServices(req, res, next) {
  try {
    const services = await Service.find({ isActive: true }).sort({ order: 1, number: 1 }).lean();
    return res.json({ services });
  } catch (err) {
    return next(err);
  }
}

export async function listAllServicesAdmin(req, res, next) {
  try {
    const services = await Service.find().sort({ order: 1, number: 1 }).lean();
    return res.json({ services });
  } catch (err) {
    return next(err);
  }
}

export async function getServiceBySlug(req, res, next) {
  try {
    const service = await Service.findOne({ slug: req.params.slug }).lean();
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    const relatedProjects = await Project.find(
      service.relatedProjectSlugs?.length
        ? { slug: { $in: service.relatedProjectSlugs } }
        : {}
    )
      .limit(3)
      .lean();
    return res.json({ service, relatedProjects });
  } catch (err) {
    return next(err);
  }
}

export async function createService(req, res, next) {
  try {
    const service = await Service.create(req.body);
    return res.status(201).json({ service });
  } catch (err) {
    return next(err);
  }
}

export async function updateService(req, res, next) {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    return res.json({ service });
  } catch (err) {
    return next(err);
  }
}

export async function deleteService(req, res, next) {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Service not found' });
    }
    return res.json({ message: 'Service deleted successfully' });
  } catch (err) {
    return next(err);
  }
}
