import type { BusinessInquiry } from '../types/domain';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export interface ResendEmailPayload {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  html: string;
  text: string;
}

export function buildInquiryEmailPayload(
  inquiry: BusinessInquiry,
  options: {
    toEmail: string;
    fromEmail: string;
  }
): ResendEmailPayload {
  const safeRef = escapeHtml(inquiry.referenceId);
  const safeName = escapeHtml(inquiry.name);
  const safeCompany = escapeHtml(inquiry.companyName);
  const safeEmail = escapeHtml(inquiry.email);
  const safePhone = escapeHtml(inquiry.phone || 'Not provided');
  const safeCountry = escapeHtml(inquiry.country);
  const safeProduct = escapeHtml(inquiry.productOfInterest);
  const safeMessageHtml = escapeHtml(inquiry.message).replace(/\n/g, '<br />');
  const safeDate = escapeHtml(new Date(inquiry.createdAt).toUTCString());

  const subject = sanitizeHeaderLine(
    `New Export Inquiry [${inquiry.referenceId}] — ${inquiry.companyName}`
  );

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f5f5f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111111;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e5e5;">
      <tr>
        <td style="background:#080808;padding:24px 28px;border-bottom:3px solid #E50914;">
          <div style="font-size:16px;font-weight:700;letter-spacing:0.18em;color:#ffffff;">RUDHEERAS</div>
          <div style="font-size:11px;letter-spacing:0.2em;color:#a3a3a3;margin-top:4px;">NEW WEBSITE ENQUIRY</div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 18px 0;font-size:14px;color:#404040;">
            A new international trade inquiry has been submitted and saved to the website backend.
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;width:160px;">Reference ID</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;font-weight:600;color:#080808;">${safeRef}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;">Submitted</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#080808;">${safeDate}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#080808;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;">Company</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#080808;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#080808;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;">Phone</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#080808;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;">Country</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#080808;">${safeCountry}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#737373;">Product of Interest</td>
              <td style="padding:10px 0;border-bottom:1px solid #eeeeee;font-weight:600;color:#080808;">${safeProduct}</td>
            </tr>
          </table>
          <div style="margin-top:22px;padding:16px;background:#f5f5f4;border:1px solid #e5e5e5;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#737373;margin-bottom:8px;">Message</div>
            <div style="font-size:14px;line-height:1.6;color:#171717;">${safeMessageHtml}</div>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    'RUDHEERAS — New Website Enquiry',
    '',
    `Reference ID: ${inquiry.referenceId}`,
    `Submitted: ${new Date(inquiry.createdAt).toUTCString()}`,
    `Name: ${inquiry.name}`,
    `Company: ${inquiry.companyName}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || 'Not provided'}`,
    `Country: ${inquiry.country}`,
    `Product of Interest: ${inquiry.productOfInterest}`,
    '',
    'Message:',
    inquiry.message,
  ].join('\n');

  return {
    from: options.fromEmail,
    to: [options.toEmail],
    reply_to: inquiry.email,
    subject,
    html,
    text,
  };
}
