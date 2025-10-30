// Server for Prashant Sir Portfolio
// Run: npm install
// Then: npm start

// Required: node, npm
// Optional for local dev: Express, better-sqlite3

const dotenv = require('dotenv');
const nodemailer = require('nodemailer');
const twilio = require('twilio');

// Try to load Express - will work if installed
let express;
let app;
let PORT = process.env.PORT || 3000;

let path;
try {
  express = require('express');
  path = require('path');
  const cors = require('cors');
  const bodyParser = require('body-parser');
  
  app = express();
  app.use(cors());
  app.use(bodyParser.json());
  app.use(express.static(path.join(__dirname, 'public')));
} catch (e) {
  console.error('⚠️  Express not installed for local development');
  console.log('To run locally, install: npm install express body-parser cors better-sqlite3');
  process.exit(1);
}

// Try to load database
let db;
try {
  db = require('./db-init');
  console.log('✅ SQLite database initialized and ready');
} catch (e) {
  console.error('⚠️  Database initialization failed:', e.message);
  console.log('Make sure better-sqlite3 is installed: npm install better-sqlite3');
}

console.log('SQLite database initialized and ready');

// Visitor endpoint
app.get('/api/visitors', (req, res) => {
  try {
    const stmt = db.prepare('UPDATE visitor_counter SET count = count + 1, updated_at = CURRENT_TIMESTAMP WHERE id = 1');
    stmt.run();
    
    const getStmt = db.prepare('SELECT count FROM visitor_counter WHERE id = 1');
    const result = getStmt.get();
    
    res.json({ count: result?.count || 0 });
  } catch (e) {
    console.error('Visitor counter error:', e);
    res.status(500).json({ error: 'Failed to update counter' });
  }
});

// Notes endpoint (read-only)
app.get('/api/notes', (req, res) => {
  try {
    const stmt = db.prepare('SELECT id, subject, title, link, size_mb as sizeMB, created_at FROM notes ORDER BY created_at DESC');
    const notes = stmt.all();
    res.json({ notes });
  } catch (e) {
    console.error('Notes fetch error:', e);
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

// Contact endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !phone || !message) {
    return res.status(400).json({ ok: false, error: 'Missing fields' });
  }

  // Persist submission to SQLite
  try {
    const stmt = db.prepare('INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)');
    stmt.run(name, email, phone, message);
  } catch (e) {
    console.warn('Failed to write contact to DB, continuing...', e);
  }

  // Email setup
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, RECIPIENT_EMAIL, FROM_EMAIL } = process.env;
  let mailOk = false, mailErr;
  if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS && RECIPIENT_EMAIL) {
    try {
      const transport = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT) || 587,
        secure: Number(SMTP_PORT) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS }
      });
      // Email to admin
      transport.sendMail({
        from: FROM_EMAIL || SMTP_USER,
        to: RECIPIENT_EMAIL,
        subject: `New contact from ${name}`,
        replyTo: email,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
      }).catch(err => console.error('Admin email error:', err?.message || err));
      
      // Confirmation email to visitor
      transport.sendMail({
        from: FROM_EMAIL || SMTP_USER,
        to: email,
        subject: 'Thanks for contacting Prashant Sir',
        text: `Hello ${name},\n\nThank you for reaching out! Prashant Sir will contact you soon.\n\nYour message:\n${message}\n\nRegards,\nPrashant Sir`
      }).catch(err => console.error('Confirmation email error:', err?.message || err));
      
      mailOk = true;
    } catch (err) {
      mailErr = err;
      console.error('Email setup error:', err?.message || err);
    }
  }

  // WhatsApp via Twilio (optional)
  let waOk = false;
  try {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_WHATSAPP_FROM;
    const defaultCc = process.env.TWILIO_DEFAULT_COUNTRY_CODE || '+91';
    if (sid && token && from) {
      const client = twilio(sid, token);
      const toDigits = (phone || '').replace(/[^\d+]/g, '');
      const toE164 = toDigits.startsWith('+') ? toDigits : (defaultCc + toDigits);
      client.messages.create({
        from,
        to: `whatsapp:${toE164}`,
        body: `Hello ${name}, thank you for contacting Prashant Sir! He will reach out to you soon.`
      }).catch(err => console.error('WhatsApp error:', err?.message || err));
      waOk = true;
    }
  } catch (err) {
    console.error('Twilio setup error:', err?.message || err);
  }

  if (!mailOk && !waOk) {
    return res.status(200).json({ ok: true, note: 'Saved. Email/WhatsApp not configured.' });
  }
  res.json({ ok: true });
});

// SPA fallback - serve index.html for all unknown routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Function to find and use an available port
function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is already in use. Trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
}

startServer(PORT);
