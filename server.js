import { createServer } from 'http';
import nodemailer from 'nodemailer';

// ── Dev: Ethereal fake SMTP (auto-credentials, no setup needed) ──
// ── Prod: Gmail SMTP used  uncomment  ──

// ════════════════════════════════════════════════════
// ════════════════════════════════════════════════════
const GMAIL_USER = 'test@yopmail.com';   // email
const GMAIL_PASS = 'test@yopmail.com';    // Gmail App Password 
// ════════════════════════════════════════════════════

async function getTransporter() {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_PASS },
  });
  return { transporter, isEthereal: false };
}

const TO_EMAIL = 'test@yopmail.com'; // receive email

createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  if (req.method === 'POST' && req.url === '/contact.php') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', async () => {
      try {
        const { name, email, phone, company } = JSON.parse(body);
        const { transporter, isEthereal } = await getTransporter();

        const info = await transporter.sendMail({
          from: '"The Convoke" <noreply@theconvoke.com>',
          to: TO_EMAIL,
          replyTo: email,
          subject: 'New Contact Form – The Convoke',
          html: `
            <h2>New Contact Form Submission</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Phone:</b> ${phone || '—'}</p>
            <p><b>Company:</b> ${company || '—'}</p>
          `,
        });

        console.log(`\n✅ Email sent to: ${TO_EMAIL}\n`);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      } catch (err) {
        console.error('❌ Mail error:', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: err.message }));
      }
    });
  } else {
    res.writeHead(404); res.end();
  }
}).listen(3001, () => console.log('📧 Mail server running: http://localhost:3001'));
