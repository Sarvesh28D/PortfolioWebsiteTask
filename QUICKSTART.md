# 🚀 Quick Start Guide

## What Changed?

### ✅ MongoDB → SQLite
- No more external database needed
- Database file stored locally in `/data/portfolio.db`
- Automatic initialization on first run

### ✅ Brand New UI
- Professional gradient design
- Smooth animations and transitions
- Dark/Light mode
- Better mobile responsiveness
- Modern typography with Google Fonts

### ✅ Same Features
- Contact form with SMTP emails
- WhatsApp notifications
- Visitor counter
- Notes/resources section

---

## 🔧 Setup in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create `.env` File
Create a file named `.env` in the root directory:

```env
PORT=3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
RECIPIENT_EMAIL=where@to-send.com
FROM_EMAIL=noreply@example.com
```

### Step 3: Run the Server
```bash
npm start
```

Visit: `http://localhost:3000`

---

## 📧 SMTP Setup (Gmail Example)

1. Go to: https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer"
3. Copy the 16-character password
4. Paste in `SMTP_PASS` in `.env`

**That's it!** Emails will now work.

---

## 🎨 Customize Your Site

### Change Your Name/Info
Edit `public/index.html`:
- Search for "Prashant Sir" → Replace with your name
- Search for "kawleaniruddh981@gmail.com" → Your email
- Search for "+919168642089" → Your WhatsApp number

### Change Colors
Edit `public/styles.css` (Line 10-11):
```css
--primary: #0d6efd;        /* Blue → Your color */
--secondary: #6f42c1;      /* Purple → Your color */
```

### Update Profile Picture
1. Replace `/public/assets/profile.jpg` with your photo
2. Image should be ~500x500px

---

## 📱 Test Everything

### Contact Form
- Fill out form with test data
- Check email inbox
- Verify WhatsApp link works

### Dark Mode
- Click moon icon in navbar
- Should switch dark/light theme
- Check localStorage persists choice

### Visitor Counter
- Counter should increment on page load
- Check SQLite database: `/data/portfolio.db`

---

## 🐛 If Something Breaks

### Port Already in Use
```bash
PORT=3001 npm start
```

### Module Not Found
```bash
npm install
```

### Database Corrupted
```bash
rm data/portfolio.db
npm start
```

### Check Logs
Look at console output when you run `npm start`

---

## 📊 Database Structure

### Contacts Table
```
id | name | email | phone | message | created_at
```

### Visitor Counter Table
```
id | count | updated_at
```

### Notes Table
```
id | subject | title | link | size_mb | created_at
```

---

## 🌐 Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| `PORT` | Server port | `3000` |
| `SMTP_HOST` | Email server | `smtp.gmail.com` |
| `SMTP_PORT` | Email port | `587` or `465` |
| `SMTP_USER` | Your email | `you@gmail.com` |
| `SMTP_PASS` | Email password | `xxxx xxxx xxxx xxxx` |
| `RECIPIENT_EMAIL` | Admin email | `admin@example.com` |
| `FROM_EMAIL` | Sender name | `noreply@example.com` |

---

## 🚀 Deploy to Production

### Option 1: Heroku
```bash
heroku create your-app-name
git push heroku main
heroku config:set SMTP_HOST=smtp.gmail.com
# Set other variables...
```

### Option 2: Railway
1. Connect GitHub repo
2. Add environment variables
3. Deploy button

### Option 3: DigitalOcean
1. Create Ubuntu droplet
2. Install Node.js
3. Clone repo
4. Set `.env`
5. Run `npm start`

---

## 📞 Quick Support

**Email not working?**
- Check `.env` has correct credentials
- Verify SMTP credentials are correct
- Check if Gmail requires app password

**Site looks broken?**
- Clear browser cache (Ctrl+Shift+Delete)
- Check console for errors (F12)
- Restart server (Ctrl+C, npm start)

**Database issues?**
- Delete `/data/portfolio.db` and restart
- It will auto-recreate on next run

---

## ✨ Features

- 🎨 Modern professional design
- 🌓 Dark/Light mode
- 📱 Mobile responsive
- ✉️ Email notifications
- 💬 WhatsApp integration
- 📊 Visitor counter
- 📚 Resources section
- ⚡ Fast & lightweight

---

**That's it! Your site is ready to go! 🎉**

For detailed documentation, see `MIGRATION_GUIDE.md`
