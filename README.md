# 🎓 Prashant Sir's Professional Portfolio Website

A modern, professional portfolio website built with **vanilla JavaScript, HTML5, and CSS3**, deployed on **Netlify** with serverless functions.

## 🌟 Features

- ✨ **Modern Design** - Professional gradient UI with smooth animations
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive** - Works perfectly on mobile, tablet, and desktop
- 📧 **Contact Form** - Email notifications via SMTP
- 💬 **WhatsApp Integration** - Send messages via WhatsApp
- 📊 **Visitor Counter** - Track site visitors
- ⚡ **Blazing Fast** - Hosted on Netlify CDN
- 🔒 **Secure** - CORS enabled, input validation
- 🎯 **SEO Ready** - Proper semantic HTML

## 🚀 Quick Start

### Local Development

```bash
# 1. Navigate to project
cd "Portfolio-website"

# 2. Install ALL dependencies (including optional local dev ones)
npm install express cors body-parser better-sqlite3

# 3. Also install base dependencies (if not already done)
npm install

# 4. Create .env file for email (optional)
cp .env.example .env
# Edit .env with your SMTP credentials (see Email Setup section below)

# 5. Start development server
npm start

# 6. Open browser and visit:
# http://localhost:3000
```

**First time setup?** Run this:
```bash
npm install express cors body-parser better-sqlite3 && npm start
```

Then visit `http://localhost:3000` in your browser. ✨

### Deploy to Netlify

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Select your GitHub repository
   - Click Deploy

3. **Add Environment Variables**
   - Go to Site Settings → Environment
   - Add SMTP credentials:
     - `SMTP_HOST` = smtp.gmail.com
     - `SMTP_PORT` = 587
     - `SMTP_USER` = your-email@gmail.com
     - `SMTP_PASS` = app-specific-password
     - `RECIPIENT_EMAIL` = admin@example.com

4. **Redeploy**
   - Go to Deployments → Trigger deploy

**Done!** Your site is now live! 🎉

## 📧 Email Setup (Gmail)

1. Enable 2-Factor Authentication
2. Get app-specific password:
   - Visit: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password
3. Add to `.env` as `SMTP_PASS`

## 📁 Project Structure

```
Portfolio-website/
├── public/                          # Static files (served directly)
│   ├── index.html                  # Main page
│   ├── styles.css                  # Styling
│   ├── script.js                   # Frontend logic
│   └── assets/                     # Images, icons
├── netlify/
│   └── functions/                  # Serverless functions
│       ├── visitors.js             # Visitor counter
│       ├── notes.js                # Notes/resources
│       └── contact.js              # Contact form handler
├── netlify.toml                     # Netlify configuration
├── package.json                     # Dependencies
├── .env.example                     # Environment variables template
└── README.md                        # This file
```

## 🔧 Configuration

### netlify.toml
Configuration for Netlify deployment:
- Build command: `npm run build`
- Publish directory: `public`
- Functions directory: `netlify/functions`
- Redirects for SPA routing

### .env
Environment variables (not committed to git):
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
RECIPIENT_EMAIL=admin@example.com
FROM_EMAIL=noreply@example.com
```

## 🌐 API Endpoints

### GET /api/visitors
Returns current visitor count
```json
{ "count": 123 }
```

### GET /api/notes
Returns available notes/resources
```json
{ 
  "notes": [
    {
      "id": 1,
      "subject": "Digital Communication",
      "title": "DC Notes",
      "link": "...",
      "sizeMB": 2.3
    }
  ]
}
```

### POST /api/contact
Submit contact form
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "message": "Hello..."
}
```

## 🧪 Testing

### Run Locally
```bash
npm start
# Test at http://localhost:3000
```

### Test Functions
```bash
# Visitor counter
curl https://your-site.netlify.app/.netlify/functions/visitors

# Contact form
curl -X POST https://your-site.netlify.app/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","phone":"1234567890","message":"Test"}'
```

## 📊 Features Breakdown

### Frontend
- ✅ Responsive CSS Grid/Flexbox
- ✅ Dark/Light mode with localStorage
- ✅ Form validation
- ✅ Smooth animations (AOS.js)
- ✅ Typed text effects (Typed.js)
- ✅ Bootstrap 5 components

### Backend (Netlify Functions)
- ✅ Visitor counter (tracks page views)
- ✅ Contact form submission
- ✅ Email notifications via SMTP
- ✅ WhatsApp integration (Twilio)
- ✅ CORS enabled

### Deployment
- ✅ Netlify hosting (free tier)
- ✅ Automatic SSL certificate
- ✅ Global CDN
- ✅ Git integration
- ✅ Environment variables
- ✅ Serverless functions

## 🔐 Security Features

- ✅ Input validation (frontend & backend)
- ✅ CORS headers configured
- ✅ No sensitive data in frontend
- ✅ Environment variables for secrets
- ✅ HTTPS enforced
- ✅ Security headers in netlify.toml

## 📚 Documentation

- **QUICKSTART.md** - 5-minute setup guide
- **MIGRATION_GUIDE.md** - Technical reference
- **DEPLOY_STEPS.md** - Detailed deployment instructions
- **TEST_REPORT.md** - Code review and testing results
- **NETLIFY_DEPLOYMENT.md** - Netlify-specific guide
- **NETLIFY_ANALYSIS.md** - Compatibility analysis

## 🐛 Troubleshooting

### Contact form not working?
1. Check `.env` has SMTP credentials
2. Verify app-specific password (not regular password)
3. Check Netlify function logs
4. Verify environment variables are set in Netlify

### Visitor counter always 0?
- Counter is stored in `/tmp` on Netlify (resets on redeploy)
- For persistence, integrate MongoDB Atlas
- See NETLIFY_DEPLOYMENT.md for details

### Site not loading?
1. Check Netlify build logs
2. Ensure all files committed to GitHub
3. Verify netlify.toml exists
4. Check functions in netlify/functions/

## 💻 Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js (Netlify Functions)
- **Email:** Nodemailer + SMTP
- **Messaging:** Twilio (WhatsApp)
- **Hosting:** Netlify
- **CDN:** Netlify Global CDN
- **UI:** Bootstrap 5, Custom CSS

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🚀 Performance

- **Page Load:** < 2 seconds
- **Largest Contentful Paint:** < 1.5s
- **Time to Interactive:** < 2s
- **Lighthouse Score:** 90+

## 📈 Monitoring

### View Logs
- Netlify Dashboard → Functions → Logs
- Real-time function execution logs

### Monitor Deployments
- Netlify Dashboard → Deployments
- Build history and status

### Analytics
- Netlify Dashboard → Analytics
- Visitor statistics and bandwidth

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📝 License

This project is open source and available under the ISC License.

## 🙋 Support

For issues or questions:
1. Check the documentation files
2. Review DEPLOY_STEPS.md
3. Check Netlify function logs
4. Contact via email or WhatsApp

## 🎯 Next Steps

1. ✅ Customize your information
2. ✅ Add your profile photo
3. ✅ Set up SMTP credentials
4. ✅ Deploy to Netlify
5. ✅ Share your portfolio
6. ✅ Monitor and improve

## 📞 Contact

- **Email:** kawleaniruddh981@gmail.com
- **WhatsApp:** +919168642089
- **GitHub:** [@AK-0ss](https://github.com/AK-0ss)

---

## ⭐ If This Helped

If you found this project helpful, please give it a ⭐ on GitHub!

**Made with ❤️ by Prashant Sir**

---

## Version History

- **v2.1** (Oct 31, 2025) - Netlify-ready with serverless functions
- **v2.0** (Oct 31, 2025) - SQLite to modern UI redesign
- **v1.0** (Oct 1, 2025) - Initial release with MongoDB

---

**Last Updated:** October 31, 2025
**Status:** ✅ Ready for Deployment