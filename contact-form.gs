// Google Apps Script for the website contact form.
// Setup: Google Sheet (row 1: Time | Name | Email | Message) → Extensions → Apps Script → paste this →
// Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone → copy the /exec URL
// into CONTACT_FORM_URL in index.html. After editing this script, use Manage deployments → Edit → New version
// so the URL stays the same.

const NOTIFY = 'arun@gmail.com'; // TODO: where enquiry alerts go

function doPost(e) {
  const p = e.parameter || {};
  if (p.website) return ContentService.createTextOutput('ok'); // honeypot: bots fill this, humans don't

  const name = String(p.name || '').slice(0, 200);
  const email = String(p.email || '').slice(0, 200);
  const message = String(p.message || '').slice(0, 5000);
  if (!name || !email || !message) return ContentService.createTextOutput('missing');

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  // Prefix with ' so text starting with = + - @ is stored as text, not run as a formula
  const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;
  sheet.appendRow([new Date(), safe(name), safe(email), safe(message)]);

  MailApp.sendEmail({
    to: NOTIFY,
    replyTo: email,
    subject: 'Website enquiry from ' + name,
    body: name + ' (' + email + ') wrote:\n\n' + message
  });
  return ContentService.createTextOutput('ok');
}
