# 🚀 Step-by-Step Netlify Deployment Guide

## Prerequisites
- GitHub account
- Netlify account (free)
- Your portfolio project pushed to GitHub

---

## 📋 Step 1: Prepare Your Code (5 minutes)

### 1.1 Check Everything is Committed
```bash
cd "c:\Users\ashis\OneDrive\Desktop\Prashant sir portfoilio website js task\Portfolio-website"
git status
```

You should see:
- ✅ `netlify/functions/*` files added
- ✅ `netlify.toml` file added
- ✅ `package.json` updated
- ✅ `.gitignore` updated

### 1.2 Commit and Push
```bash
git add .
git commit -m "Prepare for Netlify deployment - add functions and configuration"
git push origin main
```

---

## 🔗 Step 2: Connect to Netlify (5 minutes)

### 2.1 Go to Netlify
Visit: https://app.netlify.com

### 2.2 Click "New site from Git"
- Click button in top right
- Select "New site from Git"

### 2.3 Choose GitHub
- Click "GitHub"
- Authorize Netlify (if first time)

### 2.4 Select Repository
- Search for "Portfolio-website"
- Click on it
- Click "Install"

### 2.5 Configure Build
You should see:
```
Owner: AK-0ss
Branch: main
Build command: npm run build
Publish directory: public
Functions directory: netlify/functions
```

If anything is wrong, click "Edit settings" to fix it.

### 2.6 Deploy
Click "Deploy site"

**Wait 2-3 minutes for build...**

---

## 📧 Step 3: Add Environment Variables (5 minutes)

### 3.1 Go to Site Settings
- Dashboard → Your Site → Site Settings
- Click "Build & Deploy" → "Environment"

### 3.2 Add Variables
Click "Edit variables" and add:

```
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_USER = your-email@gmail.com
SMTP_PASS = your-app-password
RECIPIENT_EMAIL = admin@example.com
FROM_EMAIL = noreply@example.com
```

**For WhatsApp (optional):**
```
TWILIO_ACCOUNT_SID = your_sid
TWILIO_AUTH_TOKEN = your_token
TWILIO_WHATSAPP_FROM = whatsapp:+14155238886
TWILIO_DEFAULT_COUNTRY_CODE = +91
```

### 3.3 Redeploy
- Go to "Deployments"
- Click "Trigger deploy" → "Deploy site"

**Wait for redeploy to complete...**

---

## 🧪 Step 4: Test Everything (10 minutes)

### 4.1 Visit Your Site
- Look for "Site URL" in Netlify dashboard
- Example: `https://your-site-name.netlify.app`
- Visit it!

### 4.2 Test Contact Form
1. Fill out contact form
2. Submit
3. Check:
   - ✅ Success message appears
   - ✅ Admin email received
   - ✅ Confirmation email received
   - ✅ WhatsApp link works (if enabled)

### 4.3 Test Features
1. ✅ Dark mode toggle works
2. ✅ Navigation works
3. ✅ Mobile layout looks good
4. ✅ Visitor counter updates
5. ✅ Notes load properly

### 4.4 Check Function Logs
- Netlify Dashboard → Functions → Logs
- Should see successful function executions

---

## 🎯 Step 5: Custom Domain (Optional, 10 minutes)

### 5.1 In Netlify Dashboard
- Site Settings → Domain management
- Click "Add custom domain"
- Enter your domain (example: myportfolio.com)

### 5.2 Update DNS
Follow Netlify's instructions to update your domain registrar's DNS settings.

**Typical settings:**
```
Type: CNAME
Name: www
Value: your-site-name.netlify.app
```

**Wait 24 hours for DNS to propagate**

---

## ✅ Verification Checklist

After deployment, verify:

- [ ] Site loads in browser
- [ ] All pages/sections accessible
- [ ] Contact form loads
- [ ] Dark mode works
- [ ] Mobile layout works
- [ ] Fill contact form, try submit
- [ ] Check email for notifications
- [ ] No console errors (F12)
- [ ] Functions shown in Netlify logs
- [ ] SMTP variables properly set
- [ ] Site is publicly accessible

---

## 🐛 Troubleshooting

### Issue: Build Failed

**Solution:**
- Go to "Deployments"
- Click on failed deploy
- Check error logs
- Most common: Missing environment variable

### Issue: Functions Not Found (404)

**Solution:**
- Check `netlify.toml` exists in root
- Functions must be in `netlify/functions/`
- Redeploy after file changes

### Issue: Email Not Sending

**Solution:**
1. Verify SMTP credentials in Netlify environment
2. Gmail: Use app-specific password (not regular password)
3. Check Netlify function logs for errors
4. Test manually with curl:
```bash
curl -X POST https://your-site.netlify.app/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","phone":"1234567890","message":"Hello"}'
```

### Issue: Visitor Counter Always 0

**Solution:**
- This is expected - stored in `/tmp` which resets
- To fix: Integrate MongoDB Atlas (see Advanced section)

### Issue: Styles Look Broken

**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Check Build & Deploy > Builds
- Ensure `public` directory is set as publish folder

---

## 🔐 Security Checklist

- [ ] .env NOT committed to git
- [ ] Secrets in Netlify environment, not in code
- [ ] GitHub repo is private or public (your choice)
- [ ] Netlify environment variables not accessible in client code
- [ ] SMTP password is app-specific password
- [ ] CORS properly configured

---

## 📊 Monitoring Your Site

### View Function Logs
- Netlify Dashboard → Functions → Logs
- See real-time execution
- Check for errors

### View Analytics
- Netlify Dashboard → Analytics
- See visitor stats
- View bandwidth usage

### Set Up Alerts
- Netlify Dashboard → Notifications
- Get email on deploy failure
- Get alerts on errors

---

## 🚀 Going Live

### When Ready:
1. Update Netlify URL in your resume/profile
2. Share site with friends/colleagues
3. Test contact form thoroughly
4. Monitor logs daily for first week
5. Set up backups (email copies of contacts)

### After Launch:
1. Monitor Netlify logs for errors
2. Check SMTP delivery
3. Monitor site uptime
4. Collect feedback
5. Make improvements

---

## 💡 Pro Tips

### Tip 1: Keep Local Copy
Keep your local project updated and committed to git regularly.

### Tip 2: Test Before Deploy
Test locally first:
```bash
npm start
# Visit http://localhost:3000
```

### Tip 3: Review Netlify Settings
- Site Settings → Build & Deploy
- Check all configurations are correct

### Tip 4: Monitor First Week
Check logs daily for first week after launch to catch issues early.

### Tip 5: Use Git Workflow
- Create feature branches
- Test locally
- Push to main
- Auto-deploys from main

---

## 📞 Need Help?

### Common Resources
- **Netlify Docs:** https://docs.netlify.com
- **Function Docs:** https://docs.netlify.com/functions/overview/
- **Deploy Issues:** https://docs.netlify.com/troubleshooting/

### Test Your Setup
```bash
# Test visitor function
curl https://your-site.netlify.app/.netlify/functions/visitors

# Test notes function
curl https://your-site.netlify.app/.netlify/functions/notes

# Test contact function
curl -X POST https://your-site.netlify.app/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"9999999999","message":"Test message"}'
```

---

## ✨ Final Checklist

### Before You Deploy
- [ ] All code committed to GitHub
- [ ] .env NOT committed
- [ ] netlify.toml exists
- [ ] netlify/functions/ created with files
- [ ] package.json updated
- [ ] public/ folder has HTML/CSS/JS

### During Deployment
- [ ] Monitor build progress
- [ ] Fix any build errors
- [ ] Wait for deployment to complete
- [ ] Add environment variables
- [ ] Trigger redeploy

### After Deployment
- [ ] Visit site and verify
- [ ] Test contact form
- [ ] Check email delivery
- [ ] Review function logs
- [ ] Share site URL

---

## 🎉 Success!

When you see your site live at `https://your-site.netlify.app`, you're done!

**Your portfolio is now:**
- ✅ Live on the internet
- ✅ Accessible to everyone
- ✅ Processing contact forms
- ✅ Sending emails
- ✅ Professional looking

**Congratulations! 🚀**

---

## 📋 Quick Reference

### URLs
- **Netlify Dashboard:** https://app.netlify.com
- **Your Site:** https://your-site-name.netlify.app

### Environment Variables
```
SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
RECIPIENT_EMAIL, FROM_EMAIL
TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_FROM
```

### Commands
```bash
git add .
git commit -m "message"
git push origin main
npm run build
```

### File Locations
- Functions: `netlify/functions/`
- Static files: `public/`
- Config: `netlify.toml`
- Environment: Netlify Dashboard

---

**Last Updated:** October 31, 2025

**Questions?** Check the documentation files in your project root.
