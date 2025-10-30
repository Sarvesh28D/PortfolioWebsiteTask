# 📍 "Get In Touch" Email Section - Location Guide

## Quick Navigation Map

### 🎨 **Frontend UI** - What User Sees
📄 **File:** `public/index.html`
- **Lines 277-368:** Complete contact section
  - Lines 278-282: Section title & description
  - Lines 288-312: Contact info (email, phone, location)
  - Lines 319-345: Contact form HTML
    - Line 323: Name field (`id="name"`)
    - Line 327: Email field (`id="email"`)
    - Line 331: Phone field (`id="phone"`)
    - Line 335: Message textarea (`id="message"`)
    - Line 339: Submit button

---

### ⚙️ **Frontend Logic** - Form Handling
📄 **File:** `public/script.js`
- **Lines 66-83:** WhatsApp link setup
- **Lines 85-188:** Contact form handling
  - Lines 108-135: Validation function
    - Line 112: Email regex validation
    - Line 114: Phone regex validation (10+ digits)
  - Lines 150-188: Form submission
    - Line 155: `POST /api/contact` fetch call
    - Line 166: Show success message
    - Line 171-174: Open WhatsApp chat

**Key Variables:**
- `WHATSAPP_NUMBER = '+919168642089'` (Line 85)
- `form = document.getElementById('contact-form')` (Line 87)
- `statusEl = document.getElementById('form-status')` (Line 88)

---

### 🔧 **Backend Processing** - Email Sending
📄 **File:** `server.js`
- **Lines 74-154:** Contact API endpoint

#### Step-by-Step:
```
Line 75:   app.post('/api/contact', (req, res) => {
Line 76:     Extract: name, email, phone, message
Line 77:     Validate: All fields required
Line 83:     Save to SQLite database
Line 90:     Get SMTP credentials from .env
Line 94-106: Create Nodemailer transport
Line 101-106: Send email to admin
Line 108-111: Send confirmation to visitor
Line 123:    Send WhatsApp (if configured)
Line 136:    Send response to frontend
```

#### Email Templates:
- **Admin Email (Line 101-106):**
  - To: `RECIPIENT_EMAIL` (from .env)
  - Subject: "New contact from {name}"
  - Contains: Name, Email, Phone, Message

- **Visitor Confirmation (Line 108-111):**
  - To: visitor's email
  - Subject: "Thanks for contacting Prashant Sir"
  - Contains: Thank you message + their message

---

### 📧 **Email Configuration**
📄 **File:** `.env` (create this file)
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
RECIPIENT_EMAIL=admin@example.com
FROM_EMAIL=sender@gmail.com
```

**File:** `.env.example` (template)
- Shows all required environment variables

---

## 🗂️ Complete File Structure

```
Portfolio-website/
├── public/
│   ├── index.html                          ← HTML Form (Lines 277-368)
│   ├── styles.css                          ← Form styling
│   └── script.js                           ← JavaScript validation (Lines 85-188)
│
├── server.js                               ← Backend endpoint (Lines 74-154)
├── db-init.js                              ← Database setup
├── .env                                    ← Email credentials (create this)
├── .env.example                            ← Template
│
└── GET_IN_TOUCH_EMAIL_GUIDE.md             ← This detailed guide
```

---

## 🔍 Line-by-Line Reference

### HTML Form Elements
| Element | File | Line | ID |
|---------|------|------|-----|
| Form tag | index.html | 319 | `contact-form` |
| Name input | index.html | 323 | `name` |
| Email input | index.html | 327 | `email` |
| Phone input | index.html | 331 | `phone` |
| Message textarea | index.html | 335 | `message` |
| Status div | index.html | 346 | `form-status` |
| Submit button | index.html | 339 | (type="submit") |

### JavaScript Functions
| Function | File | Line | Purpose |
|----------|------|------|---------|
| `validate()` | script.js | 108 | Check form fields |
| `setStatus()` | script.js | 97 | Show messages |
| `form.addEventListener()` | script.js | 150 | Handle submit |
| Email regex | script.js | 112 | Validate email |
| Phone regex | script.js | 114 | Validate phone |

### Backend Processing
| Operation | File | Line | Details |
|-----------|------|------|---------|
| Extract fields | server.js | 76 | `req.body.{name,email,phone,message}` |
| Validate | server.js | 77 | Check all exist |
| Save to DB | server.js | 83 | SQLite INSERT |
| Get SMTP config | server.js | 90 | From `.env` |
| Create transport | server.js | 94 | Nodemailer setup |
| Send admin email | server.js | 101 | To RECIPIENT_EMAIL |
| Send confirm email | server.js | 108 | To visitor |
| Send WhatsApp | server.js | 123 | Twilio (optional) |

---

## 📝 How to Find Each Part

### In VS Code:
```
Ctrl+G (Go to line)

1. Go to 319 (HTML form)
2. Go to 85 (JS validation setup)
3. Go to 150 (JS form submit)
4. Go to 74 (Server endpoint)
```

### Using Terminal:
```bash
# Find all email references
grep -n "email" public/index.html
grep -n "email" public/script.js
grep -n "email" server.js

# Find form handling
grep -n "contact-form" public/script.js
grep -n "/api/contact" server.js
```

---

## 🚀 Quick Setup Steps

### 1. Create `.env` File
```bash
# In project root directory
cp .env.example .env
# Edit .env with your SMTP credentials
```

### 2. Configure Gmail (Recommended)
```
1. Go to: https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer"
3. Copy 16-character password
4. Paste into .env as SMTP_PASS
```

### 3. Restart Server
```bash
npm start
```

### 4. Test Form
- Fill all fields
- Click "Send Message"
- Check inbox for confirmation email

---

## 🎯 The Complete Data Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER FILLS FORM                         │
│         (public/index.html, lines 319-345)                      │
│  name | email | phone | message                                 │
└────────────────────┬────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────────┐
│              JAVASCRIPT VALIDATION                              │
│         (public/script.js, lines 108-135)                       │
│  Email regex ✓ | Phone regex ✓ | Not empty ✓                   │
└────────────────────┬────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────────┐
│            POST /api/contact JSON                               │
│         (public/script.js, line 155)                            │
│  { name, email, phone, message }                                │
└────────────────────┬────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────────┐
│              BACKEND PROCESSING                                 │
│         (server.js, lines 74-154)                               │
│                                                                 │
│  ├─ Save to SQLite (line 83)                                    │
│  ├─ Create SMTP transport (line 94)                             │
│  ├─ Send admin email (line 101)                                 │
│  ├─ Send visitor confirmation (line 108)                        │
│  ├─ Send WhatsApp message (line 123)                            │
│  └─ Return { ok: true } (line 136)                              │
└────────────────────┬────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────────┐
│            FRONTEND SUCCESS MESSAGE                             │
│         (public/script.js, line 166)                            │
│  "Thank you! Your message has been sent."                       │
│                                                                 │
│  + Open WhatsApp chat (line 171)                                │
│  + Reset form (line 177)                                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 💾 Database Schema

**File:** `db-init.js`

```sql
CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

All contact submissions are automatically saved here! ✅

---

## 🔐 Security Implementation

| Security | Location | How |
|----------|----------|-----|
| Input Validation | script.js:112-114 | Regex patterns |
| Prepared Statements | server.js:83 | `db.prepare()` prevents SQL injection |
| CORS | server.js:19 | `app.use(cors())` |
| Environment Variables | .env | Passwords never in code |
| HTTPS-friendly | netlify.toml | Deployment ready |

---

## 📞 Contact Information Display

**File:** `public/index.html` (Lines 288-312)

```
Email:    kawleaniruddh981@gmail.com
WhatsApp: +91 9168642089
Location: Available for online and offline sessions
```

---

## ✨ Summary

Everything works together:

1. **HTML** (Lines 277-368) - Shows the form
2. **JavaScript** (Lines 85-188) - Validates & submits
3. **Server** (Lines 74-154) - Processes & sends emails
4. **.env** - Stores SMTP credentials
5. **Database** - Saves all submissions

**Result:** Professional contact form with automatic email notifications! 🎉

---

Generated: October 31, 2025
For more details, see: `GET_IN_TOUCH_EMAIL_GUIDE.md`
