# Portfolio Website - MongoDB to SQLite Migration & UI Modernization

## 📋 Overview
This guide covers the migration from MongoDB to SQLite and the modern UI redesign of your portfolio website.

---

## 🔄 Changes Made

### 1. **Database Migration: MongoDB → SQLite**

#### Dependencies Updated
```json
REMOVED: "mongoose": "^8.7.0"
ADDED:   "better-sqlite3": "^9.2.2"
```

#### New Files Created
- **`db-init.js`** - SQLite database initialization and schema setup

#### Database Schema (SQLite)
```sql
-- Contact submissions
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Visitor counter
CREATE TABLE visitor_counter (
  id INTEGER PRIMARY KEY DEFAULT 1,
  count INTEGER DEFAULT 0,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Notes/resources
CREATE TABLE notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject TEXT NOT NULL,
  title TEXT NOT NULL,
  link TEXT NOT NULL,
  size_mb REAL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### Benefits of SQLite
- ✅ **No external database required** - File-based storage
- ✅ **Easy deployment** - Single `.db` file
- ✅ **Lower resource usage** - Perfect for small to medium projects
- ✅ **Fast queries** - Good performance for portfolio data
- ✅ **Local development** - No MongoDB setup needed

#### Migration in `server.js`
- Removed all MongoDB connection logic
- Replaced async/await MongoDB queries with synchronous SQLite queries
- Maintained same API endpoints (`/api/visitors`, `/api/notes`, `/api/contact`)

---

## 🎨 UI Modernization

### Design Improvements

#### 1. **Color System**
- Professional gradient palette (Primary + Secondary)
- Improved contrast ratios for accessibility
- Dark mode with carefully chosen colors
- CSS variables for easy theming

#### 2. **Typography**
- Added **Google Fonts** (Inter + Poppins)
- Better font weights (300-800)
- Improved letter spacing for readability
- Hierarchical heading sizes

#### 3. **Components**
- **Expertise Cards** - Gradient icons with hover effects
- **Course Cards** - Badges for difficulty levels
- **Resource Cards** - Modern file-based display
- **Contact Info** - Icon-based layout with better spacing

#### 4. **Visual Effects**
- Smooth transitions and hover animations
- Gradient text and buttons
- Box shadows for depth
- Smooth scroll behavior
- Active navigation indicator

#### 5. **Navigation**
- Sticky navbar with scroll effect
- Active link highlighting with underline animation
- Mobile-responsive hamburger menu
- Theme toggle (dark/light mode)

### New Sections
1. **Hero Section** - More impactful with stats
2. **Expertise Section** - 6 cards highlighting key areas
3. **Courses Section** - With difficulty badges and duration
4. **Resources Section** - Improved resource cards with PDF icons
5. **Contact Section** - Split into info + form layout

---

## 📧 SMTP Configuration

### Location in Codebase
- **File**: `server.js` (lines ~65-90)
- **Function**: Contact form submission handler

### SMTP Environment Variables
```env
SMTP_HOST=smtp.gmail.com          # Your email provider's SMTP server
SMTP_PORT=587                      # 587 for TLS, 465 for SSL
SMTP_USER=your-email@gmail.com    # Your email
SMTP_PASS=your-app-password       # App-specific password (not regular password)
RECIPIENT_EMAIL=admin@example.com # Where to send admin notifications
FROM_EMAIL=noreply@example.com    # Optional sender address
```

### How SMTP Works in This App
When someone submits the contact form:
1. **Email to Admin** - Receives form submission details
2. **Confirmation to Visitor** - Thank you message

### Gmail Setup (Recommended)
1. Enable 2-factor authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use app password (not your regular Gmail password)
4. `SMTP_HOST`: `smtp.gmail.com`
5. `SMTP_PORT`: `587`

### Example `.env` File
```env
PORT=3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
RECIPIENT_EMAIL=admin@example.com
FROM_EMAIL=noreply@example.com

# Optional: WhatsApp notifications via Twilio
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
TWILIO_DEFAULT_COUNTRY_CODE=+91
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 14+
- npm or yarn

### Installation Steps

```bash
# 1. Navigate to project directory
cd Portfolio-website

# 2. Install dependencies
npm install

# 3. Create .env file in root
# Add SMTP and other environment variables

# 4. Start the server
npm start

# For development with auto-reload
npm run dev
```

### Database Initialization
The database is automatically created on first run:
- Location: `/data/portfolio.db`
- Tables are created automatically by `db-init.js`
- No manual setup required!

---

## 📁 File Structure

```
Portfolio-website/
├── public/
│   ├── index.html          # Modernized HTML (NEW)
│   ├── styles.css          # Professional styling (UPDATED)
│   ├── script.js           # Enhanced JS (UPDATED)
│   └── assets/
│       └── profile.jpg
├── data/
│   └── portfolio.db        # SQLite database (Auto-created)
├── scripts/
│   └── checkMongo.js       # (No longer used)
├── db-init.js              # NEW: Database initialization
├── server.js               # UPDATED: SQLite instead of MongoDB
├── package.json            # UPDATED: New dependencies
└── README.md
```

---

## 🔄 API Endpoints

### 1. Get Visitor Count
```
GET /api/visitors
Response: { count: 123 }
```

### 2. Get Notes/Resources
```
GET /api/notes
Response: { notes: [...] }
```

### 3. Submit Contact Form
```
POST /api/contact
Body: {
  name: string,
  email: string,
  phone: string,
  message: string
}
Response: { ok: true }
```

---

## 🎯 Key Features

### Frontend
- ✨ Modern, professional design
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive
- ⚡ Smooth animations (AOS)
- 🎯 Typed.js for dynamic text
- 🔄 Form validation
- 📊 Visitor counter

### Backend
- 📦 SQLite database (lightweight)
- 📧 SMTP email notifications
- 📱 WhatsApp integration (Twilio)
- ✅ Input validation
- 🔒 CORS enabled
- 🚀 Express.js server

---

## 🐛 Troubleshooting

### Database Issues
```bash
# Clear database and start fresh
rm data/portfolio.db
npm start
```

### Email Not Sending
- Check `.env` file has correct SMTP credentials
- Verify app password (for Gmail)
- Check firewall/proxy settings
- Look for error messages in console

### Port Already in Use
- The server automatically finds next available port
- Or manually set: `PORT=3001 npm start`

### Dark Mode Not Working
- Check localStorage: `localStorage.getItem('theme')`
- Clear browser cache
- Check CSS variables are defined

---

## 📝 Customization

### Change Primary Color
Edit CSS variables in `styles.css`:
```css
:root {
  --primary: #0d6efd;        /* Change this */
  --secondary: #6f42c1;      /* And this */
}
```

### Update WhatsApp Number
Edit `script.js`:
```javascript
const WHATSAPP_NUMBER = '+919168642089';  // Change this
```

### Modify Section Names
Update navigation links in `index.html`:
```html
<a class="nav-link" href="#expertise">Expertise</a>
```

---

## 🔒 Security Notes

1. **Never commit `.env`** - Add to `.gitignore`
2. **SMTP Password** - Use app-specific passwords
3. **CORS** - Currently accepts all origins (consider restricting)
4. **Input Validation** - Forms are validated on frontend AND backend

---

## 📦 Dependencies

```json
{
  "better-sqlite3": "SQLite database driver",
  "express": "Web framework",
  "nodemailer": "Email service",
  "cors": "Cross-origin requests",
  "dotenv": "Environment variables",
  "body-parser": "Request parsing",
  "twilio": "WhatsApp integration"
}
```

Dev dependencies:
```json
{
  "nodemon": "Auto-reload on changes"
}
```

---

## 🚀 Deployment

### Environment Setup
1. Set environment variables on hosting platform
2. Ensure Node.js is installed
3. Run `npm install` on server

### Sample Hosting Options
- **Heroku** - `git push heroku main`
- **Railway** - GitHub integration
- **Render** - Easy Node.js deployment
- **DigitalOcean** - VPS with full control

---

## 📞 Support & Maintenance

### Regular Backups
```bash
# Backup SQLite database
cp data/portfolio.db data/portfolio.backup.db
```

### Monitor Database
```bash
# Check database size
ls -lh data/portfolio.db

# Query visitor count
# Use SQLite browser or CLI tool
```

---

## ✅ Checklist Before Launch

- [ ] Update contact information in HTML
- [ ] Add profile image to `/public/assets/profile.jpg`
- [ ] Configure `.env` file with SMTP credentials
- [ ] Test contact form submission
- [ ] Test dark mode toggle
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Verify visitor counter increments
- [ ] Test email notifications
- [ ] Set up proper error logging

---

## 📞 Need Help?

- Check console for error messages: `F12 → Console`
- Review server logs: `npm start` output
- Test API endpoints manually with Postman
- Verify environment variables are loaded

---

**Last Updated**: October 31, 2025
**Version**: 2.0 (SQLite + Modern UI)
