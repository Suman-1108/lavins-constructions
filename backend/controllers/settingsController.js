import SiteSettings from '../models/SiteSettings.js';

export async function getSettings(req, res, next) {
  try {
    let settings = await SiteSettings.findOne({ key: 'singleton' }).lean();
    if (!settings) {
      const created = await SiteSettings.create({
        key: 'singleton',
        contact: {
          phone: process.env.PH_NUMBER || '',
          whatsapp: process.env.WHATSAPP_NUMBER || process.env.PH_NUMBER || '',
        },
      });
      settings = created.toObject();
    }

    const envPhone = (process.env.PH_NUMBER || '').trim();
    const envWhatsapp = (process.env.WHATSAPP_NUMBER || envPhone).trim();
    const resolvedSettings = {
      ...settings,
      contact: {
        ...settings.contact,
        phone: settings.contact?.phone || envPhone,
        whatsapp: settings.contact?.whatsapp || envWhatsapp,
      },
    };

    return res.json({ settings: resolvedSettings });
  } catch (err) {
    return next(err);
  }
}

export async function updateSettings(req, res, next) {
  try {
    const allowedSections = ['stats', 'contact', 'social', 'seo'];
    const updates = {};
    for (const key of allowedSections) {
      if (req.body[key] && typeof req.body[key] === 'object') {
        updates[key] = req.body[key];
      }
    }
    const settings = await SiteSettings.findOneAndUpdate(
      { key: 'singleton' },
      { $set: updates },
      { new: true, upsert: true, runValidators: true }
    );
    return res.json({ settings });
  } catch (err) {
    return next(err);
  }
}
