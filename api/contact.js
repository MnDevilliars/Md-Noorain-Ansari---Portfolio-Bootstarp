import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const { name = '', email = '', subject = '', message = '', botcheck = '' } = body;

    // Honeypot anti-spam check
    if (botcheck) {
      return res.status(200).json({ ok: true });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanSubject = String(subject).trim();
    const cleanMessage = String(message).trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      return res.status(400).json({ ok: false, error: 'All fields are required.' });
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }

    const gmailUser = process.env.GMAIL_USER || 'md.noorain.ansari.17@gmail.com';
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailAppPassword) {
      return res.status(503).json({
        ok: false,
        fallbackRequired: true,
        error: 'SMTP credentials not configured on server.',
      });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: gmailUser,
      replyTo: `"${cleanName.replace(/"/g, '')}" <${cleanEmail}>`,
      subject: `[Portfolio] ${cleanSubject}`,
      text: `New message from your portfolio:\n\nName: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\nMessage:\n${cleanMessage}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #090B0D; color: #E9EDF0; border: 1px solid #1B2227; border-radius: 10px; padding: 24px;">
          <div style="font-size: 12px; color: #C6FF5E; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 8px;">
            Portfolio Contact Inquiry
          </div>
          <h2 style="margin: 0 0 16px; font-size: 20px; color: #FFFFFF;">
            ${escapeHtml(cleanSubject)}
          </h2>
          <div style="background: #151A1E; border: 1px solid #263038; border-radius: 8px; padding: 14px; margin-bottom: 16px; font-size: 14px;">
            <p style="margin: 4px 0;"><strong>From:</strong> ${escapeHtml(cleanName)}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(cleanEmail)}" style="color: #C6FF5E;">${escapeHtml(cleanEmail)}</a></p>
          </div>
          <div style="background: #101417; border-left: 3px solid #C6FF5E; padding: 14px; border-radius: 4px; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">
${escapeHtml(cleanMessage)}
          </div>
        </div>
      `,
    });

    return res.status(200).json({ ok: true, message: 'Message delivered to Gmail.' });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to send email right now. Please try again.',
    });
  }
}

