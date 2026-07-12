'use server';

import nodemailer from 'nodemailer';
import {
  validateContactForm,
  type ContactFormData,
  type SubmitResult,
} from '@/services/contactService';

/**
 * Server action to handle contact form submissions
 */
export async function submitContactFormAction(
  formData: ContactFormData,
  clientMetadata: Record<string, string>
): Promise<SubmitResult> {
  try {
    // 1. Validate form data
    const validationErrors = validateContactForm(formData);
    if (validationErrors.length > 0) {
      return {
        success: false,
        validationErrors,
        error: 'Please fix the validation errors',
      };
    }

    // 2. Prepare SMTP Configuration
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipientEmailsString = process.env.CONTACT_RECIPIENT_EMAILS;

    if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
      console.error('[Server Action] SMTP configuration is incomplete in .env.local.');
      return {
        success: false,
        error: 'Email service configuration error. Please try again later.',
      };
    }

    if (!recipientEmailsString) {
      console.error('[Server Action] CONTACT_RECIPIENT_EMAILS is not defined.');
      return {
        success: false,
        error: 'Email recipient configuration error. Please try again later.',
      };
    }

    // Split recipients by comma
    const recipients = recipientEmailsString
      .split(',')
      .map((email) => email.trim())
      .filter((email) => email.length > 0);

    if (recipients.length === 0) {
      console.error('[Server Action] No valid recipient emails found.');
      return {
        success: false,
        error: 'Email recipient configuration error. Please try again later.',
      };
    }

    console.log('[Server Action] Dispatching email to:', recipients);
    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'UTC' }) + ' UTC';

    // Premium HTML Template
    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Contact Inquiry - ${formData.name}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background-color: #0a0a0a;
      color: #ffffff;
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      background-color: #050505;
      padding: 40px 20px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #0d0d0d;
      border: 1px solid #1a1a1a;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.8);
    }
    .header {
      background: linear-gradient(135deg, #1e1b4b 0%, #031e1e 100%);
      padding: 35px 30px;
      border-bottom: 1px solid #1a1a1a;
      text-align: left;
    }
    .header h1 {
      margin: 0;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: -0.03em;
      color: #ffffff;
      line-height: 1.2;
    }
    .header p {
      margin: 8px 0 0 0;
      font-size: 14px;
      color: #94a3b8;
      font-weight: 500;
    }
    .content {
      padding: 35px 30px;
    }
    .section-title {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: #64748b;
      margin-top: 0;
      margin-bottom: 18px;
      border-bottom: 1px solid #1a1a1a;
      padding-bottom: 8px;
    }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 30px;
    }
    .info-table td {
      padding: 10px 0;
      vertical-align: top;
    }
    .label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #475569;
      margin-bottom: 4px;
    }
    .value {
      font-size: 15px;
      color: #f1f5f9;
      font-weight: 500;
    }
    .value a {
      color: #60a5fa;
      text-decoration: none;
    }
    .interest-badge {
      display: inline-block;
      padding: 4px 10px;
      background-color: rgba(20, 184, 166, 0.1);
      border: 1px solid rgba(20, 184, 166, 0.2);
      border-radius: 9999px;
      font-size: 13px;
      color: #2dd4bf;
      font-weight: 600;
    }
    .message-box {
      background-color: #080808;
      border: 1px solid #1a1a1a;
      border-radius: 10px;
      padding: 24px;
      font-size: 15px;
      line-height: 1.6;
      color: #cbd5e1;
      white-space: pre-wrap;
      font-weight: 400;
    }
    .footer {
      background-color: #080808;
      padding: 25px 30px;
      border-top: 1px solid #1a1a1a;
      font-size: 11px;
      color: #475569;
      line-height: 1.5;
    }
    .metadata-title {
      font-weight: 600;
      color: #64748b;
      margin-bottom: 4px;
      text-transform: uppercase;
      font-size: 10px;
      letter-spacing: 0.05em;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="container">
      <div class="header">
        <h1>New Contact Inquiry</h1>
        <p>A user submitted a new message through eplium.com/contact</p>
      </div>
      <div class="content">
        <div class="section-title">Inquiry Details</div>
        <table class="info-table">
          <tr>
            <td width="50%">
              <div class="label">Full Name</div>
              <div class="value">${formData.name}</div>
            </td>
            <td width="50%">
              <div class="label">Email Address</div>
              <div class="value"><a href="mailto:${formData.email}">${formData.email}</a></div>
            </td>
          </tr>
          <tr>
            <td style="padding-top: 15px;">
              <div class="label">Company</div>
              <div class="value">${formData.company || '<span style="color: #475569; font-style: italic;">Not provided</span>'}</div>
            </td>
            <td style="padding-top: 15px;">
              <div class="label">Phone Number</div>
              <div class="value">${formData.phone ? `<a href="tel:${formData.phone}">${formData.phone}</a>` : '<span style="color: #475569; font-style: italic;">Not provided</span>'}</div>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top: 20px;">
              <div class="label">Service Interest</div>
              <div style="margin-top: 4px;">
                <span class="interest-badge">${formData.serviceType || 'General Inquiry'}</span>
              </div>
            </td>
          </tr>
        </table>

        <div class="section-title">Message description</div>
        <div class="message-box">${formData.message}</div>
      </div>
      <div class="footer">
        <div>This email was automatically dispatched by the Eplium Next.js website server.</div>
        <div style="margin-top: 15px; border-top: 1px solid #1a1a1a; padding-top: 15px;">
          <div class="metadata-title">System & Browser Metadata</div>
          <strong>Submitted:</strong> ${timestamp} <br>
          <strong>Browser User Agent:</strong> ${clientMetadata?.userAgent || 'N/A'} <br>
          <strong>Language / Screen:</strong> ${clientMetadata?.language || 'N/A'} (${clientMetadata?.screenResolution || 'N/A'}) <br>
          <strong>Referrer:</strong> ${clientMetadata?.referrer || 'N/A'}
        </div>
      </div>
    </div>
  </div>
</body>
</html>
    `;

    // Create Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort || '465', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Send mail
    const mailOptions = {
      from: `"${formData.name}" <${smtpUser}>`, // Must be from verified user to prevent SPF/DKIM failure
      to: recipients.join(', '),
      replyTo: formData.email, // Reply directly to the sender
      subject: `New Project Inquiry from ${formData.name}`,
      html: emailHtml,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('[Server Action] Email sent successfully via SMTP:', info.messageId);

    return {
      success: true,
      data: { messageId: info.messageId },
    };
  } catch (error) {
    console.error('[Server Action] Unexpected error in submitContactFormAction:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}
