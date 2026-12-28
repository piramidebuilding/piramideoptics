// Emails a quote request, with photos, to the shop through Resend.
// Needs RESEND_API_KEY in the Vercel project's environment variables.
const TO = process.env.QUOTE_TO || 'piramideoptics@gmail.com';
const FROM = process.env.QUOTE_FROM || 'Piramide Optics website <onboarding@resend.dev>';

const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const line = (v, max) => text(v, max).replace(/[\r\n]+/g, ' ');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ sent: false });
  }

  let b;
  try { b = req.body; } catch { b = null; }
  if (!b || typeof b !== 'object') return res.status(400).json({ sent: false });

  // Hidden field that people never see. Only bots fill it in.
  if (b.website) return res.status(400).json({ sent: false });

  const name = line(b.name, 100);
  const email = line(b.email, 200);
  const message = text(b.message, 4000);
  const services = Array.isArray(b.services) ? b.services.slice(0, 10).map((s) => line(s, 60)).filter(Boolean) : [];
  if (!name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !services.length || !message || b.agreed !== true) {
    return res.status(400).json({ sent: false });
  }

  const attachments = (Array.isArray(b.photos) ? b.photos : []).slice(0, 6).flatMap((p, i) => {
    const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec((p && p.url) || '');
    return m ? [{ filename: `photo-${i + 1}.jpg`, content: m[1] }] : [];
  });

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return res.status(500).json({ sent: false });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `Quote request from ${name}: ${services.join(', ')}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Services: ${services.join(', ')}`,
          `Frame: ${line(b.frame, 200) || 'Not sure'}`,
          `Current prescription: ${b.rx === true ? 'Yes' : 'Not marked'}`,
          `Accepted risk to frame and lenses: ${b.agreed === true ? 'Yes' : 'No'}`,
          `Photos: ${attachments.length}`,
          '',
          message,
        ].join('\n'),
        ...(attachments.length ? { attachments } : {}),
      }),
    });
    if (!r.ok) {
      console.error('Resend refused the email', r.status, await r.text());
      return res.status(502).json({ sent: false });
    }
    return res.status(200).json({ sent: true });
  } catch (err) {
    console.error('Could not reach Resend', err);
    return res.status(502).json({ sent: false });
  }
};
