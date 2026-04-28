# 🌿 Sahara — TPSODL Wellness Companion
### Powered by Grok AI | 24×7 Confidential Employee Wellness Chatbot

---

## ▶️ Run Locally (Your Computer)

**Requirements:** Node.js installed (download from nodejs.org if needed)

```bash
# 1. Extract this ZIP folder
# 2. Open terminal/command prompt in the folder
# 3. Run:
node server.js

# 4. Open browser and go to:
http://localhost:3000
```

That's it! Sahara is running with real Grok AI. ✅

---

## 🌐 Share on Your Office Network

Once running, anyone on the same WiFi/network can access Sahara:

1. Find your computer's IP address:
   - Windows: Run `ipconfig` → look for IPv4 Address
   - Mac/Linux: Run `ifconfig` → look for inet address
2. Share the link: `http://YOUR_IP:3000`
   - Example: `http://192.168.1.45:3000`

---

## ☁️ Deploy Online (Free — Share with Anyone via Link)

### Option 1: Render.com (Easiest — Free)
1. Go to render.com → Sign up free
2. Click "New Web Service"
3. Upload this folder or connect GitHub repo
4. Set Start Command: `node server.js`
5. Click Deploy → Get a public URL like `https://sahara-tpsodl.onrender.com`

### Option 2: Railway.app (Also Free)
1. Go to railway.app → Sign up
2. Click "New Project" → "Deploy from GitHub" or upload folder
3. It auto-detects Node.js and deploys
4. Get a public URL instantly

### Option 3: Your Own Server / VPS
1. Upload files to server
2. Run: `node server.js`
3. Point your domain to the server

---

## 🔑 Updating the API Key

If you need to change the Grok API key, open `server.js` and change line 4:
```javascript
const GROK_API_KEY = 'xai-YOUR-NEW-KEY-HERE';
```

---

## 📁 Files
- `server.js` — Backend server (handles Grok API calls securely)
- `index.html` — Sahara's frontend UI
- `package.json` — Project config
- `README.md` — This file

---

*TPSODL Employee Wellness Programme | All conversations are confidential*
