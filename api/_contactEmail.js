/**
 * Builds the notification email for a website enquiry. The leading underscore stops Vercel from
 * exposing this file as an endpoint.
 */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ESCAPES[char])

/** `data` must already be cleaned and validated (see src/shared/contact.js). */
export function buildEnquiryEmail(data, submittedAt = new Date()) {
  const received = `${submittedAt.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })} IST`
  const rows = [
    ['Name', data.name],
    ['Email', data.email],
    ['Phone', data.phone],
    ['Company', data.company || 'Not provided'],
    ['Service', data.service],
    ['Received', received],
  ]

  const textBody = [
    'New enquiry from the website contact form',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Project details:',
    data.details,
  ].join('\n')

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#64748b;vertical-align:top;white-space:nowrap">${label}</td>` +
        `<td style="padding:8px 0;font-weight:600;word-break:break-word">${escapeHtml(value)}</td></tr>`,
    )
    .join('')

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:24px">
    <h1 style="margin:0 0 16px;font-size:20px">New website enquiry</h1>
    <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">${htmlRows}</table>
    <h2 style="margin:24px 0 8px;font-size:14px;color:#64748b">Project details</h2>
    <div style="white-space:pre-wrap;word-break:break-word;font-size:14px;line-height:1.6;background:#f8fafc;border-radius:8px;padding:16px">${escapeHtml(data.details)}</div>
    <p style="margin:24px 0 0;font-size:12px;color:#64748b">Reply to this email to answer the sender directly.</p>
  </div>
</body>
</html>`

  return { subject: `New enquiry: ${data.service} - ${data.name}`, text: textBody, html }
}
