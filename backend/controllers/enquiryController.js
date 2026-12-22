import { z } from 'zod';
import Enquiry from '../models/Enquiry.js';
import { generateEnquiryId } from '../utils/enquiryId.js';
import { saveUploadedFile } from '../services/uploadService.js';
import { sendEnquiryEmails } from '../services/emailService.js';

const enquiryPayloadSchema = z.object({
  type: z.enum(['quote', 'contact']).optional().default('quote'),
  website: z.string().max(0).optional(),
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  mobile: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{8,16}$/, 'Please enter a valid mobile number'),
  email: z.string().trim().email('Please enter a valid email address'),
  location: z.string().trim().optional().default(''),
  serviceRequired: z.string().trim().optional().default(''),
  propertyType: z.string().trim().optional().default(''),
  constructionType: z.string().trim().optional().default(''),
  floors: z.string().trim().optional().default(''),
  bhk: z.string().trim().optional().default(''),
  plotArea: z.string().trim().optional().default(''),
  builtUpArea: z.string().trim().optional().default(''),
  budgetInr: z.string().trim().optional().default(''),
  expectedStartDate: z.string().trim().optional().default(''),
  preferredCompletionDate: z.string().trim().optional().default(''),
  additionalRequirements: z.string().trim().max(3000).optional().default(''),
  subject: z.string().trim().max(200).optional().default(''),
  message: z.string().trim().max(3000).optional().default(''),
  consentAccepted: z.union([z.boolean(), z.string()]).transform((val) => val === true || val === 'true'),
});

export async function createEnquiry(req, res, next) {
  try {
    if (req.body.website && String(req.body.website).trim().length > 0) {
      return res.status(400).json({ error: 'Invalid submission detected.' });
    }

    const parsed = enquiryPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Validation failed',
        issues: parsed.error.issues,
      });
    }

    const data = parsed.data;
    if (!data.consentAccepted) {
      return res.status(400).json({ error: 'Privacy consent is required to submit an enquiry.' });
    }

    const uploadedDocs = [];
    if (Array.isArray(req.files) && req.files.length > 0) {
      for (const file of req.files) {
        const saved = await saveUploadedFile(file, 'lavins/enquiries');
        uploadedDocs.push(saved);
      }
    }

    const enquiryId = generateEnquiryId();
    const enquiry = await Enquiry.create({
      enquiryId,
      type: data.type,
      personalInfo: {
        fullName: data.fullName,
        mobile: data.mobile,
        email: data.email,
      },
      projectInfo: {
        location: data.location,
        serviceRequired: data.serviceRequired,
        propertyType: data.propertyType,
        constructionType: data.constructionType,
        floors: data.floors,
        bhk: data.bhk,
        plotArea: data.plotArea,
        builtUpArea: data.builtUpArea,
      },
      budgetTimeline: {
        budgetInr: data.budgetInr,
        expectedStartDate: data.expectedStartDate,
        preferredCompletionDate: data.preferredCompletionDate,
        additionalRequirements: data.additionalRequirements,
      },
      documents: uploadedDocs,
      subject: data.subject,
      message: data.message,
      consentAccepted: true,
      ipAddress: req.ip || '',
    });

    const emailStatus = await sendEnquiryEmails(enquiry);

    return res.status(201).json({
      success: true,
      enquiryId: enquiry.enquiryId,
      message: 'Your enquiry has been submitted successfully.',
      emailStatus,
    });
  } catch (err) {
    return next(err);
  }
}

export async function listEnquiries(req, res, next) {
  try {
    const { status, search, type } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (type && type !== 'All') filter.type = type;
    if (search) {
      const regex = new RegExp(String(search).trim(), 'i');
      filter.$or = [
        { enquiryId: regex },
        { 'personalInfo.fullName': regex },
        { 'personalInfo.email': regex },
        { 'personalInfo.mobile': regex },
        { 'projectInfo.location': regex },
      ];
    }

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).lean();
    return res.json({ enquiries });
  } catch (err) {
    return next(err);
  }
}

export async function updateEnquiry(req, res, next) {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;
    const allowedStatuses = [
      'New',
      'Contacted',
      'Follow-up',
      'Site Visit Scheduled',
      'Quotation Sent',
      'Converted',
      'Closed',
    ];

    const updates = {};
    if (status) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ error: 'Invalid status value.' });
      }
      updates.status = status;
    }
    if (typeof adminNotes === 'string') {
      updates.adminNotes = adminNotes;
    }

    const updated = await Enquiry.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    return res.json({ enquiry: updated });
  } catch (err) {
    return next(err);
  }
}

export async function deleteEnquiry(req, res, next) {
  try {
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    return res.json({ message: 'Enquiry deleted' });
  } catch (err) {
    return next(err);
  }
}

function escapeCsv(val) {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function exportEnquiriesCsv(req, res, next) {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
    const headers = [
      'Enquiry ID',
      'Type',
      'Status',
      'Full Name',
      'Mobile',
      'Email',
      'Location',
      'Service Required',
      'Property Type',
      'BHK',
      'Plot Area',
      'Built-up Area',
      'Budget (INR)',
      'Created At',
    ];
    const rows = enquiries.map((e) =>
      [
        e.enquiryId,
        e.type,
        e.status,
        e.personalInfo?.fullName,
        e.personalInfo?.mobile,
        e.personalInfo?.email,
        e.projectInfo?.location,
        e.projectInfo?.serviceRequired,
        e.projectInfo?.propertyType,
        e.projectInfo?.bhk,
        e.projectInfo?.plotArea,
        e.projectInfo?.builtUpArea,
        e.budgetTimeline?.budgetInr,
        new Date(e.createdAt).toISOString(),
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="lavins-enquiries.csv"');
    return res.send(csv);
  } catch (err) {
    return next(err);
  }
}
