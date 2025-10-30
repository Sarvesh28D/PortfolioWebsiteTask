# 🚨 TROUBLESHOOTING: Website Appears Blank

## ⚠️ Possible Reasons

### 1. **Not Running the Server** (Most Common ❌)
If you're just opening the HTML file in browser, it won't work.

**Solution:** Start the server

```bash
npm start
# Then visit http://localhost:3000
```

### 2. **API Calls Failing**
The JavaScript is trying to call `/api/visitors` but the server isn't responding.

**Solution:** Check if server is running
```bash
# Should see: "Server running on http://localhost:3000"
```

### 3. **CSS Not Loading**
Check browser console (F12) for errors.

**Solution:** Clear cache and hard refresh
```
Ctrl + Shift + Delete  (Clear cache)
Ctrl + F5             (Hard refresh)
```

### 4. **JavaScript Errors**
Check console for errors.

**Solution:** Open DevTools
```
Press F12 → Console tab
Look for red error messages
```

---

## ✅ Quick Fix Steps

### Step 1: Make Sure Node is Installed
```bash
node --version
# Should show: v18.x.x or v20.x.x
```

### Step 2: Install Dependencies
```bash
cd "c:\Users\ashis\OneDrive\Desktop\Prashant sir portfoilio website js task\Portfolio-website"
npm install
```

### Step 3: Start Server
```bash
npm start
```

**You should see:**
```
Server running on http://localhost:3000
SQLite database initialized and ready
```

### Step 4: Open in Browser
```
Visit: http://localhost:3000
```

---

## 🔍 Verify Everything

### Check 1: Server Running
```bash
# In new terminal
curl http://localhost:3000
# Should return HTML content
```

### Check 2: API Working
```bash
# Test visitor counter
curl http://localhost:3000/api/visitors
# Should return: { "count": 1 }
```

### Check 3: Static Files
```bash
# Test CSS
curl http://localhost:3000/styles.css
# Should return CSS content

# Test JS
curl http://localhost:3000/script.js
# Should return JavaScript content
```

---

## 🖥️ Browser DevTools Check

### Open Developer Tools
```
Windows/Linux: F12 or Ctrl+Shift+I
Mac: Cmd+Option+I
```

### Check Tabs

**Console Tab:**
- Look for red errors
- Look for failed API calls

**Network Tab:**
- Check if files load (200 status)
- Check if API calls work
- Look for 404 errors

**Application Tab:**
- Check localStorage
- Check if theme is saved

---

## 🎯 Common Error Messages & Solutions

### Error: "Cannot GET /"
- ❌ Server not running
- ✅ Solution: `npm start`

### Error: "Failed to fetch"
- ❌ Server not responding
- ✅ Solution: Restart server

### Error: "Cannot find module"
- ❌ Dependencies not installed
- ✅ Solution: `npm install`

### Error: "EADDRINUSE"
- ❌ Port 3000 already in use
- ✅ Solution: `PORT=3001 npm start`

---

## 💡 Pro Tips

### Tip 1: Always Use npm start
```bash
npm start
# NOT just opening index.html in browser
```

### Tip 2: Check Port 3000
```bash
# On Windows, check what's using port 3000
netstat -ano | findstr :3000

# If taken, use different port
PORT=3001 npm start
```

### Tip 3: Fresh Start
```bash
# Kill old process (Ctrl+C in terminal)
# Clear npm cache
npm cache clean --force

# Reinstall
npm install

# Start fresh
npm start
```

### Tip 4: Use Ctrl+Shift+I or F12
Keep DevTools open while developing to catch errors immediately.

---

## ✅ Step-by-Step Working Setup

```bash
# 1. Navigate to project
cd "c:\Users\ashis\OneDrive\Desktop\Prashant sir portfoilio website js task\Portfolio-website"

# 2. Clean install
rm -r node_modules package-lock.json
npm install

# 3. Start server
npm start

# 4. Open browser
# Visit: http://localhost:3000

# 5. Check DevTools (F12)
# Should see:
# ✅ HTML loaded
# ✅ CSS loaded
# ✅ JS loaded
# ✅ No errors
```

---

## 🎉 When It's Working

You should see:
```
✅ Navigation bar at top (with logo)
✅ Hero section (large heading)
✅ "Empowering Minds Through Education"
✅ Get In Touch button
✅ Dark mode toggle
✅ Beautiful gradient design
✅ Smooth animations
✅ Responsive layout
```

---

## 📱 Test All Features

After it loads:

1. **Dark Mode**
   - Click moon icon
   - Should switch theme
   - Check localStorage in F12

2. **Contact Form**
   - Scroll to contact section
   - Fill form
   - Click Submit
   - Should send email (if SMTP configured)

3. **Navigation**
   - Click each link
   - Should smoothly scroll

4. **Responsive**
   - Resize browser
   - Should adapt layout

---

## 🔧 If Still Blank

### Nuclear Option - Fresh Start

```bash
# 1. Kill any running processes
# Press Ctrl+C in terminal multiple times

# 2. Delete temp files
cd "c:\Users\ashis\OneDrive\Desktop\Prashant sir portfoilio website js task\Portfolio-website"
rmdir node_modules /s
del package-lock.json

# 3. Fresh install
npm install

# 4. Start server
npm start

# 5. Open http://localhost:3000
```

---

## 📞 Still Not Working?

Check these in order:
1. ✅ Is npm installed? → `npm --version`
2. ✅ Is Node installed? → `node --version`
3. ✅ Are dependencies installed? → `ls node_modules` (should have folders)
4. ✅ Is port 3000 free? → `netstat -ano | findstr :3000`
5. ✅ Does `npm start` work? → Should see "Server running..."
6. ✅ Can you access http://localhost:3000? → Copy-paste into browser
7. ✅ Check DevTools (F12) → Any errors?

---

## ✨ Should Look Like This

```
┌─────────────────────────────────────┐
│  🎓 Prashant Sir     📱 Dark Mode   │  ← Navbar
├─────────────────────────────────────┤
│                                     │
│  Empowering Minds Through Education │  ← Hero
│                                     │
│  📧 Get In Touch   ⬇️ Learn More    │  ← Buttons
│                                     │
├─────────────────────────────────────┤
│  15+ Years  500+ Students  ### Visitors
├─────────────────────────────────────┤
│  Areas of Expertise (6 cards)       │
├─────────────────────────────────────┤
│  Featured Courses (4 cards)         │
├─────────────────────────────────────┤
│  Learning Resources (cards)         │
├─────────────────────────────────────┤
│  Get In Touch (contact form)        │
├─────────────────────────────────────┤
│  © 2025 Prashant Sir - Footer       │
└─────────────────────────────────────┘
```

---

**Run `npm start` and visit http://localhost:3000**

**If still blank, check DevTools (F12) Console for error messages.**
