import nodemailer from 'nodemailer'

/**
 * Creates a Nodemailer transporter from environment variables.
 * Supported services: Gmail, Outlook, any SMTP.
 *
 * Required .env variables:
 *   SMTP_HOST    – e.g. smtp.gmail.com
 *   SMTP_PORT    – e.g. 465 (SSL) or 587 (TLS)
 *   SMTP_SECURE  – true for port 465, false for 587
 *   SMTP_USER    – sender email address
 *   SMTP_PASS    – app password / SMTP password
 *   COMPANY_EMAIL – recipient: Pknexusgroup@gmail.com
 */
function createTransporter() {
  return nodemailer.createTransport({
    host:   process.env.SMTP_HOST,
    port:   parseInt(process.env.SMTP_PORT || '465', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

/**
 * Formats Indian date/time for the email body.
 */
function istNow() {
  return new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  })
}

/**
 * Builds the HTML email body for the company notification.
 */
function buildEmailHtml(data) {
  const row = (label, value) => value
    ? `<tr>
         <td style="padding:10px 16px;font-weight:600;color:#374151;background:#f9fafb;width:160px;border-bottom:1px solid #e5e7eb;">${label}</td>
         <td style="padding:10px 16px;color:#111827;border-bottom:1px solid #e5e7eb;">${value}</td>
       </tr>`
    : ''

  return `
  <!DOCTYPE html>
  <html lang="en">
  <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
  <body style="margin:0;padding:0;font-family:'Segoe UI',Arial,sans-serif;background:#f3f4f6;">
    <div style="max-width:620px;margin:30px auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

      <!-- Header -->
      <div style="background:linear-gradient(135deg,#1e3a8a,#4c1d95);padding:28px 32px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="width:44px;height:44px;background:rgba(255,255,255,0.15);border-radius:12px;display:flex;align-items:center;justify-content:center;">
            <span style="color:#fff;font-weight:900;font-size:16px;">PK</span>
          </div>
          <div>
            <p style="color:#fff;font-size:18px;font-weight:700;margin:0;">New Inquiry Received</p>
            <p style="color:#93c5fd;font-size:13px;margin:0;">PK Nexus Technology Pvt Ltd</p>
          </div>
        </div>
      </div>

      <!-- Alert badge -->
      <div style="background:#eff6ff;border-left:4px solid #2563eb;padding:14px 24px;margin:0;">
        <p style="color:#1e40af;font-weight:600;font-size:14px;margin:0;">
          📩 A new project inquiry has been submitted via your website.
        </p>
      </div>

      <!-- Details table -->
      <div style="padding:24px 32px;">
        <p style="color:#374151;font-weight:700;font-size:15px;margin:0 0 12px;">Inquiry Details</p>
        <table style="width:100%;border-collapse:collapse;border-radius:10px;overflow:hidden;border:1px solid #e5e7eb;">
          ${row('Full Name',           data.name)}
          ${row('Mobile Number',       data.mobile)}
          ${row('Email Address',       data.email)}
          ${row('Company / Business',  data.company || 'Not provided')}
          ${row('Service Required',    data.service)}
          ${row('Selected Package',    data.package  || 'Not specified')}
          ${row('Project Budget',      data.budget   || 'Not specified')}
          ${row('Contact Preference',  data.contactMethod || 'Not specified')}
          ${row('Submission Date',     istNow())}
        </table>

        <div style="margin-top:20px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px 20px;">
          <p style="color:#374151;font-weight:600;font-size:14px;margin:0 0 8px;">Project Description</p>
          <p style="color:#4b5563;font-size:14px;line-height:1.6;margin:0;white-space:pre-wrap;">${data.description}</p>
        </div>
      </div>

      <!-- Action buttons -->
      <div style="padding:0 32px 28px;display:flex;gap:12px;flex-wrap:wrap;">
        <a href="tel:${data.mobile}"
           style="display:inline-block;background:#1d4ed8;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-weight:600;font-size:13px;">
          📞 Call ${data.name.split(' ')[0]}
        </a>
        <a href="https://wa.me/91${data.mobile}?text=Hello%20${encodeURIComponent(data.name.split(' ')[0])}%2C%20thank%20you%20for%20your%20inquiry%20to%20PK%20Nexus%20Technology."
           style="display:inline-block;background:#16a34a;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-weight:600;font-size:13px;">
          💬 WhatsApp
        </a>
        <a href="mailto:${data.email}"
           style="display:inline-block;background:#0891b2;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-weight:600;font-size:13px;">
          📧 Reply via Email
        </a>
      </div>

      <!-- Footer -->
      <div style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 32px;text-align:center;">
        <p style="color:#9ca3af;font-size:12px;margin:0;">
          PK Nexus Technology Pvt Ltd &nbsp;•&nbsp; 8340133207 &nbsp;•&nbsp; Pknexusgroup@gmail.com
        </p>
      </div>
    </div>
  </body>
  </html>`
}

/**
 * Sends the inquiry notification email to the company.
 */
export async function sendInquiryEmail(data) {
  const transporter = createTransporter()

  // Verify SMTP connection before sending
  await transporter.verify()

  const mailOptions = {
    from:    `"PK Nexus Website" <${process.env.SMTP_USER}>`,
    to:      process.env.COMPANY_EMAIL || 'Pknexusgroup@gmail.com',
    replyTo: data.email,
    subject: `New Website Inquiry – ${data.name} | ${data.service}`,
    html:    buildEmailHtml(data),
    text:    buildPlainText(data),
  }

  const info = await transporter.sendMail(mailOptions)
  console.log(`📧 Inquiry email sent: ${info.messageId}`)
  return info
}

/**
 * Plain-text fallback for the email.
 */
function buildPlainText(data) {
  return `
NEW INQUIRY – PK NEXUS TECHNOLOGY
===================================
Name:              ${data.name}
Mobile:            ${data.mobile}
Email:             ${data.email}
Company:           ${data.company || 'Not provided'}
Service Required:  ${data.service}
Package Selected:  ${data.package || 'Not specified'}
Budget:            ${data.budget || 'Not specified'}
Contact Preference:${data.contactMethod || 'Not specified'}
Submitted:         ${istNow()}

PROJECT DESCRIPTION:
${data.description}
===================================
PK Nexus Technology Pvt Ltd
Phone: 8340133207
Email: Pknexusgroup@gmail.com
  `.trim()
}
