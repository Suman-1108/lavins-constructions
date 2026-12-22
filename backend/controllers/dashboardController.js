import Enquiry from '../models/Enquiry.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import InteriorDesign from '../models/InteriorDesign.js';
import GalleryItem from '../models/GalleryItem.js';
import Model3D from '../models/Model3D.js';
import SiteSettings from '../models/SiteSettings.js';

export async function getOverview(req, res, next) {
  try {
    const [
      totalEnquiries,
      newEnquiries,
      recentEnquiries,
      totalProjects,
      totalServices,
      totalInteriors,
      totalGallery,
      totalModels,
      settings,
    ] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'New' }),
      Enquiry.find().sort({ createdAt: -1 }).limit(8).lean(),
      Project.countDocuments(),
      Service.countDocuments(),
      InteriorDesign.countDocuments(),
      GalleryItem.countDocuments(),
      Model3D.countDocuments(),
      SiteSettings.findOne({ key: 'singleton' }).lean(),
    ]);

    return res.json({
      counts: {
        totalEnquiries,
        newEnquiries,
        totalProjects,
        totalServices,
        totalInteriors,
        totalGallery,
        totalModels,
      },
      recentEnquiries,
      settings,
    });
  } catch (err) {
    return next(err);
  }
}
