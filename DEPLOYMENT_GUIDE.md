# HU LoungeLink Deployment Guide

## 🚀 Super Easy Deployment (2 Minutes!)

Your project is now optimized for one-click deployment! All frontend files are in the root directory.

---

## Option 1: Vercel (RECOMMENDED - Easiest)

### Steps:
1. **Go to:** https://vercel.com
2. **Sign in** with your GitHub account
3. **Click:** "Add New Project"
4. **Import:** Select `HU-Launge_Link` repository
5. **Vercel auto-detects everything!** Just click "Deploy"
6. **Done!** ✅ Your site will be live in ~2 minutes

**That's it!** The `vercel.json` file handles all configuration automatically.

---

## Option 2: Netlify (Also Super Easy)

### Steps:
1. **Go to:** https://netlify.com
2. **Sign in** with your GitHub account
3. **Click:** "Add new site" → "Import an existing project"
4. **Select:** Your GitHub repository
5. **Netlify auto-detects** the `netlify.toml` configuration
6. **Click:** "Deploy site"
7. **Done!** ✅ Live in ~2 minutes

---

## Option 3: Railway (For Backend)

### Deploy Laravel Backend:

1. **Go to:** https://railway.app
2. **Sign in** with your GitHub account
3. **Click:** "New Project" → "Deploy from GitHub repo"
4. **Select:** `HU-Launge_Link` repository
5. **Add MySQL Database:**
   - Click "New" → "Database" → "Add MySQL"
   - Railway will auto-connect it

6. **Set Environment Variables:**
   Click on your service → "Variables" → Add these:
   
   ```env
   APP_NAME=HU-LoungeLink
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://your-app.railway.app
   
   # Database (Railway auto-fills these)
   DB_CONNECTION=mysql
   DB_HOST=${{MYSQL.MYSQLHOST}}
   DB_PORT=${{MYSQL.MYSQLPORT}}
   DB_DATABASE=${{MYSQL.MYSQLDATABASE}}
   DB_USERNAME=${{MYSQL.MYSQLUSER}}
   DB_PASSWORD=${{MYSQL.MYSQLPASSWORD}}
   ```

7. **Generate APP_KEY:**
   Run this command locally:
   ```bash
   cd backend/lounge-link-api && php artisan key:generate --show
   ```
   Copy the output and add it as `APP_KEY` variable in Railway

8. **Deploy!** Railway will automatically deploy your backend

---

## Connecting Frontend to Backend

After deploying both:

1. **Get your backend URL** from Railway (e.g., `https://your-app.railway.app`)

2. **Update API URL** in your code:
   - Open: `src/services/api.js`
   - Change:
     ```javascript
     const API_URL = 'https://your-backend-url.railway.app/api';
     ```

3. **Commit and push** the change:
   ```bash
   git add src/services/api.js
   git commit -m "Update API URL for production"
   git push origin main
   ```

4. **Vercel/Netlify will auto-redeploy** with the new API URL

---

## Project Structure (Optimized for Deployment)

```
HU-Launge_Link/
├── src/                    # React source files (root level)
├── public/                 # Public assets (root level)
├── backend/               # Laravel API
│   └── lounge-link-api/
├── package.json           # Frontend dependencies (root level)
├── vercel.json           # Vercel auto-config
├── netlify.toml          # Netlify auto-config
├── railway.json          # Railway auto-config
└── DEPLOYMENT_GUIDE.md   # This file
```

---

## Environment Variables Reference

### Frontend (Optional):
Create `.env` in root if needed:
```env
REACT_APP_API_URL=https://your-backend-url.railway.app/api
```

### Backend (Required):
Set these in Railway dashboard:
```env
APP_NAME=HU-LoungeLink
APP_ENV=production
APP_KEY=base64:YOUR_GENERATED_KEY_HERE
APP_DEBUG=false
APP_URL=https://your-backend.railway.app

DB_CONNECTION=mysql
DB_HOST=${{MYSQL.MYSQLHOST}}
DB_PORT=${{MYSQL.MYSQLPORT}}
DB_DATABASE=${{MYSQL.MYSQLDATABASE}}
DB_USERNAME=${{MYSQL.MYSQLUSER}}
DB_PASSWORD=${{MYSQL.MYSQLPASSWORD}}

SANCTUM_STATEFUL_DOMAINS=your-frontend.vercel.app
SESSION_DOMAIN=.railway.app
```

---

## Post-Deployment Checklist

✅ **Frontend deployed** on Vercel/Netlify  
✅ **Backend deployed** on Railway  
✅ **Database created** and connected  
✅ **API URL updated** in frontend  
✅ **Environment variables** set  
✅ **Migrations run** (Railway does this automatically)  

---

## Testing Your Deployment

1. **Visit your frontend URL** (from Vercel/Netlify)
2. **Try to register** a new user
3. **Login** with credentials
4. **Test booking** a lounge
5. **Check admin dashboard** functionality

---

## Troubleshooting

### Frontend Issues:
- ❌ **Build fails:** Check `package.json` dependencies
- ❌ **API not connecting:** Verify API_URL in `src/services/api.js`
- ❌ **Blank page:** Check browser console for errors

### Backend Issues:
- ❌ **500 Error:** Check Railway logs, verify APP_KEY is set
- ❌ **Database error:** Ensure MySQL is connected in Railway
- ❌ **CORS error:** Update `backend/lounge-link-api/config/cors.php`

### Quick Fixes:
```bash
# View Railway logs
# Go to Railway dashboard → Your service → Deployments → View logs

# Redeploy frontend
git commit --allow-empty -m "Trigger redeploy"
git push origin main
```

---

## Cost Breakdown

| Service | Plan | Cost |
|---------|------|------|
| Vercel | Hobby | **FREE** |
| Netlify | Starter | **FREE** |
| Railway | Starter | **$5/month** (includes $5 credit) |
| **Total** | | **~FREE** for small projects |

---

## 🎉 Ready to Deploy?

**Recommended Path:**
1. Deploy frontend on **Vercel** (2 minutes)
2. Deploy backend on **Railway** (5 minutes)
3. Connect them together (2 minutes)

**Total time: ~10 minutes for full deployment!**

---

## Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **Railway Docs:** https://docs.railway.app

**Common Issues:**
- If build fails, check the deployment logs
- If API doesn't connect, verify CORS settings
- If database fails, ensure migrations ran successfully

---

**Your project is deployment-ready! Just push to GitHub and deploy! 🚀**
