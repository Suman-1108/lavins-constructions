import nodemailer from 'nodemailer';

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || SMTP_PASS === 'your_app_specific_password') {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendEnquiryEmails(enquiry) {
  const transporter = getTransporter();
  const adminTo = process.env.ADMIN_NOTIFICATION_EMAIL || 'Lavinsconstruction@gmail.com';
  const customerEmail = enquiry.personalInfo.email;
  const customerName = enquiry.personalInfo.fullName;

  if (!transporter) {
    console.log(
      `[Email] SMTP not configured. Logged notification for enquiry ${enquiry.enquiryId} (${customerEmail})`
    );
    return { adminSent: false, customerSent: false, reason: 'SMTP not configured' };
  }

  const adminHtml = `
    <div style="font-family: Inter, Arial, sans-serif; color: #171717; max-width: 640px;">
      <div style="border-bottom: 3px solid #AC1A2D; padding-bottom: 12px; margin-bottom: 20px;">
        <h2 style="margin: 0; color: #AC1A2D;">New ${enquiry.type === 'quote' ? 'Project Quote' : 'Contact'} Enquiry</h2>
        <p style="margin: 4px 0 0; color: #686868;">Enquiry ID: <strong>${enquiry.enquiryId}</strong></p>
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #686868;">Name</td><td><strong>${customerName}</strong></td></tr>
        <tr><td style="padding: 6px 0; color: #686868;">Mobile</td><td>${enquiry.personalInfo.mobile}</td></tr>
        <tr><td style="padding: 6px 0; color: #686868;">Email</td><td>${customerEmail}</td></tr>
        ${enquiry.projectInfo?.location ? `<tr><td style="padding: 6px 0; color: #686868;">Location</td><td>${enquiry.projectInfo.location}</td></tr>` : ''}
        ${enquiry.projectInfo?.serviceRequired ? `<tr><td style="padding: 6px 0; color: #686868;">Service</td><td>${enquiry.projectInfo.serviceRequired}</td></tr>` : ''}
        ${enquiry.projectInfo?.propertyType ? `<tr><td style="padding: 6px 0; color: #686868;">Property</td><td>${enquiry.projectInfo.propertyType} (${enquiry.projectInfo.bhk || 'N/A'})</td></tr>` : ''}
        ${enquiry.budgetTimeline?.budgetInr ? `<tr><td style="padding: 6px 0; color: #686868;">Expected Budget</td><td>${enquiry.budgetTimeline.budgetInr}</td></tr>` : ''}
        ${enquiry.message ? `<tr><td style="padding: 6px 0; color: #686868;">Message</td><td>${enquiry.message}</td></tr>` : ''}
      </table>
    </div>
  `;

  const customerHtml = `
    <div style="font-family: Inter, Arial, sans-serif; color: #171717; max-width: 640px;">
      <div style="border-bottom: 3px solid #AC1A2D; padding-bottom: 12px; margin-bottom: 20px;">
        <h2 style="margin: 0; color: #AC1A2D;">LAVINS Constructions & Interiors</h2>
        <p style="margin: 4px 0 0; color: #686868;">Building Dreams. Creating Excellence.</p>
      </div>
      <p>Dear ${customerName},</p>
      <p>Thank you for reaching out to <strong>LAVINS Constructions & Interiors</strong>. We have received your enquiry and assigned reference ID <strong>${enquiry.enquiryId}</strong>.</p>
      <p>Our engineering and design team will review your requirements and get in touch with you shortly.</p>
      <p style="color: #686868; font-size: 13px; margin-top: 24px;">
        Service Locations: Tirunelveli • Thoothukudi • Nagercoil<br/>
        Email: Lavinsconstruction@gmail.com
      </p>
    </div>
  `;

  let adminSent = false;
  let customerSent = false;

  try {
    await transporter.sendMail({
      from: `"LAVINS Constructions" <${process.env.SMTP_USER}>`,
      to: adminTo,
      subject: `[LAVINS Enquiry ${enquiry.enquiryId}] ${customerName}`,
      html: adminHtml,
    });
    adminSent = true;
  } catch (err) {
    console.error('[Email] Admin notification failed:', err.message);
  }

  try {
    await transporter.sendMail({
      from: `"LAVINS Constructions & Interiors" <${process.env.SMTP_USER}>`,
      to: customerEmail,
      subject: `Enquiry Received (${enquiry.enquiryId}) — LAVINS Constructions & Interiors`,
      html: customerHtml,
    });
    customerSent = true;
  } catch (err) {
    console.error('[Email] Customer acknowledgement failed:', err.message);
  }

  return { adminSent, customerSent };
}
