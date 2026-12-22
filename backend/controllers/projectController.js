import Project from '../models/Project.js';

export async function listProjects(req, res, next) {
  try {
    const { category, bhk, location, status, featured } = req.query;
    const filter = {};
    if (category && category !== 'All Projects') {
      if (category === 'Ongoing' || category === 'Completed') {
        filter.status = category;
      } else {
        filter.category = category;
      }
    }
    if (bhk && bhk !== 'All') filter.bhk = bhk;
    if (location && location !== 'All') filter.location = location;
    if (status && status !== 'All') filter.status = status;
    if (featured === 'true') filter.featured = true;

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    return res.json({ projects });
  } catch (err) {
    return next(err);
  }
}

export async function getProjectBySlug(req, res, next) {
  try {
    const project = await Project.findOne({ slug: req.params.slug }).lean();
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    const related = await Project.find({
      slug: { $ne: project.slug },
      $or: [{ category: project.category }, { location: project.location }],
    })
      .limit(3)
      .lean();
    return res.json({ project, related });
  } catch (err) {
    return next(err);
  }
}

export async function createProject(req, res, next) {
  try {
    const project = await Project.create(req.body);
    return res.status(201).json({ project });
  } catch (err) {
    return next(err);
  }
}

export async function updateProject(req, res, next) {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.json({ project });
  } catch (err) {
    return next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    return next(err);
  }
}
