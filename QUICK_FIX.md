# ⚡ QUICK START GUIDE - Fixed Website

## 🎯 The Issue & Solution

**Problem:** Missing dependencies for local server (express, cors, body-parser, better-sqlite3)

**Solution:** Install them with npm

---

## ✅ Step 1: Install Missing Dependencies

```bash
npm install express cors body-parser better-sqlite3
```

This installs:
- `express` - Web server
- `cors` - Cross-origin support  
- `body-parser` - Parse JSON
- `better-sqlite3` - SQLite database

**Output should say:**
```
added 5 packages
```

---

## ✅ Step 2: Start the Server

```bash
npm start
```

**You should see:**
```
✅ SQLite database initialized and ready
Server running on http://localhost:3000
```

---

## ✅ Step 3: Open in Browser

```
http://localhost:3000
```

**You should see your portfolio with:**
- ✅ Navigation bar
- ✅ Hero section
- ✅ Content sections
- ✅ Contact form
- ✅ Dark mode toggle

---

## 📋 Verify It's Working

### Check 1: Refresh page (F5)
- Should see visitor count increment
- Example: "2 Visitors" → "3 Visitors"

### Check 2: Contact form
- Scroll to bottom
- Fill in form
- Click "Send Message"
- Should work (if SMTP configured in .env)

### Check 3: Dark mode
- Click moon icon in top-right
- Should toggle light/dark theme

---

## 🔍 Troubleshooting

### Problem: "Error: Cannot find module 'express'"
**Solution:**
```bash
npm install express cors body-parser better-sqlite3
```

### Problem: "Port 3000 already in use"
**Solution:**
```bash
# Kill process on port 3000
# On Windows: Ctrl+C in terminal

# Or use different port
PORT=3001 npm start
```

### Problem: "ENOENT: no such file or directory"
**Solution:**
```bash
# Delete and reinstall everything
rm -r node_modules
npm install
npm start
```

### Problem: Still blank page
**Solution:**
1. Open DevTools (F12)
2. Check Console tab for errors
3. Check Network tab - are files loading?
4. Try hard refresh: Ctrl+Shift+Delete then Ctrl+F5

---

## 📊 Full Dependency List

After `npm install`, you should have:

```bash
npm list --depth=0
```

**Should show:**
```
prashant-sir-portfolio@1.0.0
├── better-sqlite3@9.x.x
├── body-parser@1.x.x
├── cors@2.x.x
├── dotenv@16.x.x
├── express@4.x.x
├── nodemailer@7.x.x
└── twilio@4.x.x
```

---

## 🚀 You're Done!

Your website should now be:
- ✅ Fully functional locally
- ✅ With SQLite database
- ✅ Contact form working (if SMTP configured)
- ✅ Beautiful modern design
- ✅ Dark mode support
- ✅ Responsive mobile layout

---

## 📝 Next Steps

### Configure Email (Optional)
Create `.env` file:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
RECIPIENT_EMAIL=recipient@example.com
FROM_EMAIL=sender@gmail.com
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE=+1234567890
```

### Deploy to Netlify
See `NETLIFY_DEPLOYMENT.md` for instructions

### Keep Developing
```bash
npm run dev  # Uses nodemon for auto-reload
```

---

**Questions? Check TROUBLESHOOTING.md or README.md**
