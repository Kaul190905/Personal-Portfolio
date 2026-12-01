/**
 * Vercel Serverless Function: POST /api/contact
 * Supports Resend (RESEND_API_KEY), Web3Forms (WEB3FORMS_ACCESS_KEY),
 * Formspree (FORMSPREE_URL), or zero-config FormSubmit relay.
 */
const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || 'kaul190905@gmail.com';

function sanitizeText(value, maxLen = 4000) {
  return String(value || '').trim().slice(0, maxLen);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  }
  body = body || {};

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 160);
  const subject = sanitizeText(body.subject, 200);
  const message = sanitizeText(body.message, 5000);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !emailPattern.test(email) || !subject || message.length < 5) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide a valid name, email, subject, and message (minimum 5 characters).'
    });
  }

  // 1. Resend API (recommended for instant Vercel delivery via RESEND_API_KEY env var)
  if (process.env.RESEND_API_KEY) {
    try {
      const fromAddress = process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
              <h2>New Portfolio Inquiry</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <hr />
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `
        })
      });

      const resendData = await resendRes.json().catch(() => ({}));
      if (!resendRes.ok) {
        return res.status(502).json({ ok: false, error: resendData.message || 'Resend delivery failed.' });
      }
      return res.status(200).json({ ok: true, provider: 'resend', id: resendData.id });
    } catch (err) {
      return res.status(502).json({ ok: false, error: 'Failed to reach Resend service.' });
    }
  }

  // 2. Web3Forms (optional via WEB3FORMS_ACCESS_KEY env var)
  if (process.env.WEB3FORMS_ACCESS_KEY) {
    try {
      const web3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message
        })
      });
      const web3Data = await web3Res.json().catch(() => ({}));
      if (!web3Res.ok || !web3Data.success) {
        return res.status(502).json({ ok: false, error: web3Data.message || 'Web3Forms delivery failed.' });
      }
      return res.status(200).json({ ok: true, provider: 'web3forms' });
    } catch (err) {
      return res.status(502).json({ ok: false, error: 'Failed to reach Web3Forms service.' });
    }
  }

  // 3. Formspree (optional via FORMSPREE_URL env var)
  if (process.env.FORMSPREE_URL) {
    try {
      const fsRes = await fetch(process.env.FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ name, email, subject, message })
      });
      if (!fsRes.ok) {
        return res.status(502).json({ ok: false, error: 'Formspree delivery failed.' });
      }
      return res.status(200).json({ ok: true, provider: 'formspree' });
    } catch (err) {
      return res.status(502).json({ ok: false, error: 'Failed to reach Formspree service.' });
    }
  }

  // 4. Default Zero-Config Relay: FormSubmit AJAX with site origin headers
  try {
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost';
    const siteOrigin = req.headers.origin || `${proto}://${host}`;
    const siteReferer = req.headers.referer || `${siteOrigin}/`;

    const relayRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Origin': siteOrigin,
        'Referer': siteReferer,
        'User-Agent': 'Vercel-Portfolio-Contact-Relay/1.0'
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `Portfolio Inquiry: ${subject}`,
        subject,
        message,
        _template: 'table'
      })
    });

    const relayData = await relayRes.json().catch(() => ({}));
    const rawMsg = String(relayData.message || '');
    const needsActivation = /activat/i.test(rawMsg);

    if (!relayRes.ok || relayData.success === false || relayData.success === 'false') {
      return res.status(needsActivation ? 403 : 502).json({
        ok: false,
        activationRequired: needsActivation,
        error: rawMsg || 'Mail relay could not deliver the message.'
      });
    }

    return res.status(200).json({ ok: true, provider: 'formsubmit' });
  } catch (err) {
    return res.status(502).json({ ok: false, error: 'Unable to connect to email relay service.' });
  }
};
