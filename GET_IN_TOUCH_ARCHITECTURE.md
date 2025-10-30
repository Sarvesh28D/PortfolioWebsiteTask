# 📊 "Get In Touch" Email Section - Visual Architecture

## 🎨 Frontend Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  public/index.html (Lines 277-368)                         │
│  ═══════════════════════════════════════════════════════   │
│                                                             │
│  ┌─────────────────────┬────────────────────────────────┐  │
│  │   CONTACT INFO      │      CONTACT FORM              │  │
│  │   (Left Column)     │      (Right Column)            │  │
│  │                     │                                │  │
│  │ 📧 Email            │ ┌──────────────────────────┐   │  │
│  │    kawle...         │ │ Full Name        *        │   │  │
│  │                     │ │ [_______________]        │   │  │
│  │ 💬 WhatsApp         │ │ Email Address    *        │   │  │
│  │    +91 9168...      │ │ [_______________]        │   │  │
│  │                     │ │ Phone Number     *        │   │  │
│  │ 📍 Location         │ │ [_______________]        │   │  │
│  │    Online/Offline   │ │ Message          *        │   │  │
│  │                     │ │ [_______________]        │   │  │
│  │                     │ │ [  Send Message  ]       │   │  │
│  │                     │ │                          │   │  │
│  │                     │ │ Status: ✓ Sent!         │   │  │
│  │                     │ └──────────────────────────┘   │  │
│  └─────────────────────┴────────────────────────────────┘  │
│                                                             │
│  Line 319: <form id="contact-form">                        │
│  Line 323: <input id="name">                               │
│  Line 327: <input id="email">                              │
│  Line 331: <input id="phone">                              │
│  Line 335: <textarea id="message">                         │
│  Line 339: <button type="submit">                          │
│  Line 346: <div id="form-status">                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## ⚙️ Frontend Logic Flow

```javascript
public/script.js (Lines 85-188)
═══════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────┐
│  User Event: Click "Send Message"                           │
└────────────────┬────────────────────────────────────────────┘
                 ↓
         ┌───────────────────┐
         │ form.addEventListener│
         │ 'submit'          │
         │ (Line 150)        │
         └───────┬───────────┘
                 ↓
    ┌────────────────────────────────────┐
    │ e.preventDefault()                  │
    │ Stop form default submission        │
    └────────────┬───────────────────────┘
                 ↓
         ┌───────────────────┐
         │  validate()       │
         │  (Lines 108-135)  │
         └─────┬───┬─────────┘
          False│   │True
              │ ↓ │
              │ │─→ Extract form data
              │    │ name = value
              │    │ email = value
              │    │ phone = value
              │    │ message = value
              │    │ (Line 151-154)
              │    ↓
              │ setStatus('Sending...', true)
              │ (Line 157)
              │    ↓
              │ fetch('/api/contact', {
              │   method: 'POST',
              │   headers: {...},
              │   body: JSON.stringify(payload)
              │ })
              │ (Line 155)
              │    ↓
              │ Show success message ✓
              │ (Line 166)
              │    ↓
              │ Open WhatsApp chat
              │ (Line 171-174)
              │    ↓
              │ Reset form
              │ (Line 177-178)
              │
              ↓ (Failed validation)
         Show error message ✗
         (Line 145)
```

---

## 🔍 Validation Details

```
public/script.js: Lines 108-135
════════════════════════════════════════════════════════

validate()
├─ For each field: [name, email, phone, message]
│
├─ NAME:
│  └─ Check: .value.trim().length > 0
│     ✓ Valid: Non-empty string
│     ✗ Invalid: Empty → add red border
│
├─ EMAIL: (Line 112)
│  └─ Check: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
│     ✓ Valid: name@domain.com
│     ✗ Invalid: Missing @ or domain
│
├─ PHONE: (Line 114)
│  └─ Check: /^[\d\s\-\+\(\)]{10,}$/
│     ✓ Valid: 10+ digits with +, -, (), spaces
│     ✗ Invalid: Less than 10 digits
│
└─ MESSAGE:
   └─ Check: .value.trim().length > 0
      ✓ Valid: Non-empty text
      ✗ Invalid: Empty → add red border

Return: true (all valid) or false (any invalid)
```

---

## 🚀 Network Request

```
POST Request to Backend
═══════════════════════════════════════════════════════════════

1. REQUEST:
   ┌─────────────────────────────────────┐
   │ POST /api/contact                   │
   │ Content-Type: application/json      │
   │                                     │
   │ Body: {                             │
   │   "name": "John Doe",              │
   │   "email": "john@example.com",     │
   │   "phone": "+919876543210",        │
   │   "message": "Hello Prashant Sir..." │
   │ }                                   │
   └─────────────────────────────────────┘

2. SERVER PROCESSES (server.js, Lines 74-154):
   ┌─────────────────────────────────────┐
   │ ✓ Validate all fields               │
   │ ✓ Save to SQLite                    │
   │ ✓ Create SMTP transport             │
   │ ✓ Send admin email                  │
   │ ✓ Send confirmation email           │
   │ ✓ Send WhatsApp (optional)          │
   │ ✓ Return response                   │
   └─────────────────────────────────────┘

3. RESPONSE:
   ┌─────────────────────────────────────┐
   │ {                                   │
   │   "ok": true                        │
   │ }                                   │
   └─────────────────────────────────────┘
```

---

## 📧 Backend Email Flow

```
server.js: Lines 74-154
═══════════════════════════════════════════════════════════════

POST /api/contact
├─ Line 76: Destructure: name, email, phone, message
├─ Line 77: Validate all fields exist
├─ Line 83-85: Save to contacts table
│   │ INSERT INTO contacts (...) VALUES (...)
│   └─ Saved in SQLite database ✓
│
├─ Line 90: Get SMTP credentials from .env
├─ Line 92: Check if SMTP configured
├─ Line 94: Create Nodemailer transport
│   │ host: SMTP_HOST (smtp.gmail.com)
│   │ port: SMTP_PORT (465 or 587)
│   │ auth: SMTP_USER, SMTP_PASS
│   └─ Connection ready ✓
│
├─ Line 101-106: Send EMAIL #1 (to Admin)
│   │ from: FROM_EMAIL
│   │ to: RECIPIENT_EMAIL (admin@example.com)
│   │ subject: "New contact from John Doe"
│   │ replyTo: john@example.com
│   │ text: Name, Email, Phone, Message
│   └─ Email sent to admin ✓
│
├─ Line 108-111: Send EMAIL #2 (to Visitor)
│   │ from: FROM_EMAIL
│   │ to: john@example.com (visitor's email)
│   │ subject: "Thanks for contacting Prashant Sir"
│   │ text: Thank you message
│   └─ Confirmation sent to visitor ✓
│
├─ Line 123-135: Send WHATSAPP (optional)
│   │ if TWILIO_ACCOUNT_SID exists:
│   │   └─ Send WhatsApp via Twilio
│   │      "Hello John, thank you for contacting..."
│   └─ WhatsApp sent ✓
│
└─ Line 136: Return { ok: true } to frontend
```

---

## 📍 Database Storage

```
SQLite Database: data/portfolio.db
═════════════════════════════════════════════════════════════

After form submission:

contacts table:
┌────┬──────────────┬──────────────┬─────────────┬──────────────┬────────────────┐
│ id │ name         │ email        │ phone       │ message      │ created_at     │
├────┼──────────────┼──────────────┼─────────────┼──────────────┼────────────────┤
│ 1  │ John Doe     │ john@ex.com  │ 9876543210  │ Hello...     │ 2025-10-31...  │
│ 2  │ Jane Smith   │ jane@ex.com  │ 9123456789  │ Hi Prashant..│ 2025-10-31...  │
└────┴──────────────┴──────────────┴─────────────┴──────────────┴────────────────┘

Query: SELECT * FROM contacts ORDER BY created_at DESC;
Result: All contact submissions stored permanently ✓
```

---

## 🔌 Environment Configuration

```
.env (Create this file)
═════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────┐
│  SMTP Configuration (Email)                             │
├─────────────────────────────────────────────────────────┤
│ SMTP_HOST=smtp.gmail.com          (Gmail server)        │
│ SMTP_PORT=465                     (SSL port)            │
│ SMTP_USER=your-email@gmail.com    (Your email)          │
│ SMTP_PASS=xxxx-xxxx-xxxx-xxxx     (16-char app pass)    │
│ RECIPIENT_EMAIL=admin@example.com (Where to send)       │
│ FROM_EMAIL=sender@gmail.com       (From display)        │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Twilio Configuration (WhatsApp - Optional)             │
├─────────────────────────────────────────────────────────┤
│ TWILIO_ACCOUNT_SID=AC...          (Account SID)         │
│ TWILIO_AUTH_TOKEN=xxxx...         (Auth token)          │
│ TWILIO_WHATSAPP_FROM=whatsapp:... (WhatsApp number)     │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 Complete Data Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   USER BROWSER                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ public/index.html (Frontend UI)                      │  │
│  │ - Form inputs (name, email, phone, message)          │  │
│  │ - Contact info display                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                           ↕ Event                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ public/script.js (Validation & Submission)          │  │
│  │ - validate() checks format                           │  │
│  │ - fetch() sends to backend                           │  │
│  │ - Shows success/error message                        │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────┬─────────────────────────────────────────────┘
                 │ POST /api/contact
                 │ JSON payload
                 ↓
┌─────────────────────────────────────────────────────────────┐
│                 NODE.JS SERVER                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ server.js (Backend API)                              │  │
│  │ - Receives request                                   │  │
│  │ - Validates fields                                   │  │
│  │ - Saves to database                                  │  │
│  │ - Sends emails via SMTP                              │  │
│  │ - Sends WhatsApp via Twilio                          │  │
│  │ - Returns { ok: true }                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                   ↓ ↓ ↓                                     │
│    ┌────────────┬─┴─┘ └─┬──────────┐                       │
│    ↓            ↓       ↓          ↓                        │
└────┼────────────┼───────┼──────────┼─────────────────────────┘
     │            │       │          │
     ↓            ↓       ↓          ↓
  SQLite     Nodemailer  Nodemailer Twilio
  Database   (Admin)     (Visitor)  (WhatsApp)
  
  data/      Gmail       Gmail      Twilio
  portfolio  Inbox       Inbox      API
  .db        ✓ Saved     ✓ Sent     ✓ Sent
             Notification Confirmation Message
```

---

## 📋 File Cross-Reference

```
public/index.html
  ├─ Line 36: Navigation link to #contact
  ├─ Line 62-63: "Get In Touch" button (links to #contact)
  ├─ Line 277: <section id="contact"> START
  ├─ Line 282: <h2>Get In Touch</h2>
  ├─ Line 288-312: Contact info (email, phone, location)
  ├─ Line 319: <form id="contact-form"> START
  ├─ Line 323: <input id="name">
  ├─ Line 327: <input id="email">
  ├─ Line 331: <input id="phone">
  ├─ Line 335: <textarea id="message">
  ├─ Line 339: <button type="submit">
  ├─ Line 346: <div id="form-status">
  └─ Line 368: </section> END

public/script.js
  ├─ Line 85: WHATSAPP_NUMBER constant
  ├─ Line 86: Get WhatsApp link element
  ├─ Line 87: form = document.getElementById('contact-form')
  ├─ Line 88: statusEl = document.getElementById('form-status')
  ├─ Line 97-102: setStatus() function
  ├─ Line 104-135: validate() function
  ├─ Line 150-188: Form submit event listener
  │  ├─ Line 155: fetch('/api/contact', POST)
  │  ├─ Line 166: Success message
  │  ├─ Line 171-174: Open WhatsApp
  │  └─ Line 177-178: Reset form
  └─ Line 145: Error message on validation fail

server.js
  ├─ Line 9: require('nodemailer')
  ├─ Line 74: // Contact endpoint comment
  ├─ Line 75: app.post('/api/contact', (req, res) => {
  ├─ Line 76-77: Validate fields
  ├─ Line 83-85: Save to SQLite
  ├─ Line 90: Get .env variables
  ├─ Line 94: nodemailer.createTransport()
  ├─ Line 101-106: Send admin email
  ├─ Line 108-111: Send visitor confirmation
  ├─ Line 123-135: Send WhatsApp
  ├─ Line 136: res.json({ ok: true })
  └─ Line 154: }); END

.env (Create this)
  ├─ SMTP_HOST
  ├─ SMTP_PORT
  ├─ SMTP_USER
  ├─ SMTP_PASS
  ├─ RECIPIENT_EMAIL
  ├─ FROM_EMAIL
  ├─ TWILIO_ACCOUNT_SID (optional)
  ├─ TWILIO_AUTH_TOKEN (optional)
  └─ TWILIO_WHATSAPP_FROM (optional)

db-init.js
  └─ CREATE TABLE contacts (...)
     Stores all submissions permanently
```

---

## ✅ Status Indicators

```
Form Submission Status Messages:
═════════════════════════════════════════════════════════════

Normal States:
├─ Before submit: (empty)
├─ On submit: "Sending..."
├─ On success: ✓ "Thank you! Message sent. Prashant Sir will contact you soon."
└─ On error: ✗ "Could not send. Try again or contact via WhatsApp."

Validation States:
├─ Invalid name: Field turns RED border
├─ Invalid email: Field turns RED border
├─ Invalid phone: Field turns RED border
├─ Invalid message: Field turns RED border
└─ Error message: "Please correct highlighted fields."
```

---

Generated: October 31, 2025
For locations, see: `GET_IN_TOUCH_LOCATIONS.md`
For detailed guide, see: `GET_IN_TOUCH_EMAIL_GUIDE.md`
