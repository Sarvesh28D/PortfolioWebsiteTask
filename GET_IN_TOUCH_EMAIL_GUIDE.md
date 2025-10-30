# 📧 "Get In Touch" Section - Email Guide

## 🎯 Complete Flow Overview

The "Get In Touch" section has 3 main parts:

1. **Frontend HTML** - The contact form UI
2. **Frontend JavaScript** - Form submission handling  
3. **Backend Server** - Email sending via SMTP + Nodemailer

---

## 1️⃣ FRONTEND: HTML Contact Form

**File:** `public/index.html` (Lines 277-368)

### The Contact Section Structure

```html
<!-- Contact Section -->
<section id="contact" class="py-5">
  <div class="container">
    <div class="row mb-5">
      <div class="col-lg-8 mx-auto text-center" data-aos="fade-up">
        <h2 class="section-title mb-3">Get In Touch</h2>
        <p class="section-subtitle text-muted">Have questions? Interested in mentorship? Reach out today!</p>
      </div>
    </div>
    
    <div class="row g-4">
      <!-- Left: Contact Info -->
      <div class="col-lg-5" data-aos="fade-right">
        <div class="contact-info">
          <!-- Email -->
          <div class="info-item mb-4">
            <div class="info-icon">
              <i class="fas fa-envelope"></i>
            </div>
            <div>
              <h6 class="mb-1">Email</h6>
              <a href="mailto:kawleaniruddh981@gmail.com">kawleaniruddh981@gmail.com</a>
            </div>
          </div>
          
          <!-- WhatsApp -->
          <div class="info-item mb-4">
            <div class="info-icon">
              <i class="fab fa-whatsapp"></i>
            </div>
            <div>
              <h6 class="mb-1">WhatsApp</h6>
              <a id="whatsapp-link" href="#" target="_blank">+91 9168642089</a>
            </div>
          </div>
          
          <!-- Location -->
          <div class="info-item">
            <div class="info-icon">
              <i class="fas fa-map-marker-alt"></i>
            </div>
            <div>
              <h6 class="mb-1">Location</h6>
              <p class="mb-0">Available for online and offline sessions</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Right: Contact Form -->
      <div class="col-lg-7" data-aos="fade-left">
        <form id="contact-form" class="contact-form" novalidate>
          <!-- Name & Email Row -->
          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label">Full Name</label>
              <input type="text" class="form-control" id="name" required />
            </div>
            <div class="col-md-6">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-control" id="email" required />
            </div>
          </div>
          
          <!-- Phone -->
          <div class="mb-3">
            <label class="form-label">Phone Number</label>
            <input type="tel" class="form-control" id="phone" required />
          </div>
          
          <!-- Message -->
          <div class="mb-4">
            <label class="form-label">Message</label>
            <textarea class="form-control" id="message" rows="5" required></textarea>
          </div>
          
          <!-- Submit Button -->
          <button type="submit" class="btn btn-gradient btn-lg w-100">
            <i class="fas fa-paper-plane me-2"></i>Send Message
          </button>
          
          <!-- Status Messages -->
          <div id="form-status" class="mt-3 small"></div>
        </form>
      </div>
    </div>
  </div>
</section>
```

### Form Fields
- **Name** - Text input (required)
- **Email** - Email input (required, validated)
- **Phone** - Tel input (required, 10+ digits)
- **Message** - Textarea (required)

---

## 2️⃣ FRONTEND: JavaScript Form Handling

**File:** `public/script.js` (Lines 106-188)

### Form Submission Flow

```javascript
// Handle form submission
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1️⃣ VALIDATE form fields
    if (!validate()) {
      setStatus('Please correct the highlighted fields.', false);
      return;
    }

    // 2️⃣ COLLECT form data
    const payload = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      message: document.getElementById('message').value.trim(),
    };

    setStatus('Sending...', true);

    try {
      // 3️⃣ SEND to backend
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      // 4️⃣ CHECK response
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      // 5️⃣ SUCCESS message
      setStatus('✓ Thank you! Your message has been sent. Prashant Sir will contact you soon.', true);

      // 6️⃣ OPEN WhatsApp chat (optional)
      const text = `Hello Prashant Sir, this is ${payload.name} (${payload.phone}). ${payload.message}`;
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER.replace(/[^\d]/g, '')}?text=${encodeURIComponent(text)}`,
        '_blank'
      );

      // 7️⃣ RESET form
      setTimeout(() => {
        form.reset();
        statusEl.textContent = '';
      }, 2000);
    } catch (err) {
      console.error('Form error:', err);
      setStatus('✗ Could not send message. Please try again later or contact via WhatsApp.', false);
    }
  });
}
```

### Validation Rules

```javascript
function validate() {
  let valid = true;
  const fields = ['name', 'email', 'phone', 'message'];

  fields.forEach(id => {
    let isValid = false;
    if (id === 'email') {
      // Email: must contain @ and domain
      isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value);
    } else if (id === 'phone') {
      // Phone: 10+ digits, can have +, -, (), spaces
      isValid = /^[\d\s\-\+\(\)]{10,}$/.test(el.value.replace(/\s/g, ''));
    } else {
      // Name & Message: not empty
      isValid = el.value.trim().length > 0;
    }

    if (!isValid) {
      el.classList.add('is-invalid');  // Show red border
      valid = false;
    } else {
      el.classList.remove('is-invalid');
    }
  });
  return valid;
}
```

### API Endpoint
- **Endpoint:** `POST /api/contact`
- **Data:** JSON with name, email, phone, message
- **Response:** `{ ok: true }` on success

---

## 3️⃣ BACKEND: Email Sending via SMTP

**File:** `server.js` (Lines 74-154)

### Contact Endpoint Handler

```javascript
// Contact endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body || {};
  
  // 1️⃣ VALIDATE: all fields required
  if (!name || !email || !phone || !message) {
    return res.status(400).json({ ok: false, error: 'Missing fields' });
  }

  // 2️⃣ SAVE to SQLite database
  try {
    const stmt = db.prepare('INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)');
    stmt.run(name, email, phone, message);
  } catch (e) {
    console.warn('Failed to write contact to DB, continuing...', e);
  }

  // 3️⃣ SEND EMAILS via SMTP
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, RECIPIENT_EMAIL, FROM_EMAIL } = process.env;
  
  if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS && RECIPIENT_EMAIL) {
    try {
      // Create SMTP transport
      const transport = nodemailer.createTransport({
        host: SMTP_HOST,              // e.g., smtp.gmail.com
        port: Number(SMTP_PORT) || 587,
        secure: Number(SMTP_PORT) === 465,  // true if port 465
        auth: { 
          user: SMTP_USER,            // Your email
          pass: SMTP_PASS             // Your app password
        }
      });

      // EMAIL 1: Send to Admin (Prashant Sir)
      transport.sendMail({
        from: FROM_EMAIL || SMTP_USER,
        to: RECIPIENT_EMAIL,                         // Admin email
        subject: `New contact from ${name}`,
        replyTo: email,                              // Visitor's email
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
      }).catch(err => console.error('Admin email error:', err?.message));

      // EMAIL 2: Send Confirmation to Visitor
      transport.sendMail({
        from: FROM_EMAIL || SMTP_USER,
        to: email,                                   // Visitor's email
        subject: 'Thanks for contacting Prashant Sir',
        text: `Hello ${name},\n\nThank you for reaching out! Prashant Sir will contact you soon.\n\nYour message:\n${message}\n\nRegards,\nPrashant Sir`
      }).catch(err => console.error('Confirmation email error:', err?.message));

      mailOk = true;
    } catch (err) {
      console.error('Email setup error:', err?.message);
    }
  }

  // 4️⃣ SEND WhatsApp message via Twilio (optional)
  let waOk = false;
  try {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_WHATSAPP_FROM;
    
    if (sid && token && from) {
      const client = twilio(sid, token);
      const toDigits = (phone || '').replace(/[^\d+]/g, '');
      const toE164 = toDigits.startsWith('+') ? toDigits : ('+91' + toDigits);
      
      client.messages.create({
        from,
        to: `whatsapp:${toE164}`,
        body: `Hello ${name}, thank you for contacting Prashant Sir! He will reach out to you soon.`
      });
      waOk = true;
    }
  } catch (err) {
    console.error('Twilio setup error:', err?.message);
  }

  // 5️⃣ RESPOND to frontend
  if (!mailOk && !waOk) {
    return res.status(200).json({ ok: true, note: 'Saved. Email/WhatsApp not configured.' });
  }
  res.json({ ok: true });
});
```

---

## ⚙️ Environment Variables Required

**File:** `.env` (create this file)

```bash
# SMTP Configuration (for email sending)
SMTP_HOST=smtp.gmail.com              # Gmail SMTP server
SMTP_PORT=465                         # Port (465=secure, 587=TLS)
SMTP_USER=your-email@gmail.com        # Your Gmail address
SMTP_PASS=your-16-char-app-password   # App-specific password (NOT regular password)
RECIPIENT_EMAIL=admin@example.com     # Where to send contact form submissions
FROM_EMAIL=sender@gmail.com           # Display name in "From"

# Optional: Twilio for WhatsApp notifications
TWILIO_ACCOUNT_SID=your-sid
TWILIO_AUTH_TOKEN=your-token
TWILIO_WHATSAPP_FROM=whatsapp:+1234567890
TWILIO_DEFAULT_COUNTRY_CODE=+91
```

---

## 📊 Email Flow Diagram

```
User fills form
     ↓
[Frontend] Validates input
     ↓
[JavaScript] POST /api/contact with JSON data
     ↓
[Backend] Receives request
     ↓
┌─────────────────┬──────────────────┬─────────────────┐
│                 │                  │                 │
↓                 ↓                  ↓                 ↓
Save to        Create SMTP      Send Email 1       Send Email 2
SQLite         Connection       (to Admin)         (to Visitor)
Database       (Nodemailer)     with subject       with thanks
               & Connect        "New contact"      message
               to SMTP
               
                                 ↓
                            (Optional)
                            Send WhatsApp
                            via Twilio
                                 │
                                 ↓
                            Response { ok: true }
                                 ↓
                            [Frontend] Shows success
                            "Message sent!"
```

---

## 🔐 Security Notes

1. **Password Storage**
   - Never put real passwords in code
   - Use `.env` file (gitignored)
   - Use app-specific password for Gmail (not account password)

2. **Input Validation**
   - Frontend: Regex validation for email/phone
   - Backend: Check all fields are present
   - Database: SQL prepared statements (prevents injection)

3. **CORS**
   - Express has CORS enabled
   - Only allows requests from same origin

---

## 📍 File Locations Summary

| Component | File | Lines |
|-----------|------|-------|
| **HTML Form** | `public/index.html` | 277-368 |
| **Form Validation** | `public/script.js` | 108-135 |
| **Form Submission** | `public/script.js` | 150-188 |
| **Backend Handler** | `server.js` | 74-154 |
| **SMTP Config** | `.env` | (create this) |
| **Nodemailer Import** | `server.js` | 9 |
| **DB Storage** | `server.js` | 83-85 |

---

## ✅ Testing the Email

1. **Fill the form:**
   - Name: "Test User"
   - Email: "your-email@example.com"
   - Phone: "9876543210"
   - Message: "Test message"

2. **Click "Send Message"**

3. **Check:**
   - Your inbox for confirmation email
   - Admin inbox for notification email
   - Status message on page: "Message sent!"

---

## 🚀 To Enable Emails

1. Create `.env` file in root directory
2. Add SMTP credentials (Gmail recommended)
3. Restart server: `npm start`
4. Test the form

Once SMTP is configured, all contact form submissions will automatically send emails! 📧
