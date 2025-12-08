# HU LoungeLink Deployment Guide

## Quick Deployment (5 Minutes)

### Option 1: Vercel (Frontend Only) - EASIEST

1. **Go to:** https://vercel.com
2. **Sign in** with your GitHub account
3. **Click:** "Add New Project"
4. **Import:** `HU-Launge_Link` repository
5. **Configure:**
   - Framework Preset: Create React App
   - Root Directory: `frontend/lounge-link-frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`
6. **Click:** Deploy
7. **Done!** Your frontend will be live in ~2 minutes

### Option 2: Netlify (Frontend Only) - ALSO EASY

1. **Go to:** https://netlify.com
2. **Sign in** with your GitHub account
3. **Click:** "Add new site" → "Import an existing project"
4. **Select:** Your GitHub repository
5. **Netlify will auto-detect** the `netlify.toml` configuration
6. **Click:** Deploy
7. **Done!** Your site is live

### Option 3: Railway (Full Stack) - RECOMMENDED

#### Deploy Backend:
1. **Go to:** https://railway.app
2. **Sign in** with your GitHub account
3. **Click:** "New Project" → "Deploy from GitHub repo"
4. **Select:** `HU-Launge_Link` repository
5. **Add MySQL Database:**
   - Click "New" → "Database" → "Add MySQL"
6. **Configure Environment Variables:**
   - Click on your service → "Variables"
   - Add these variables:
     ```
     APP_NAME=HU-LoungeLink
     APP_ENV=production
     APP_KEY=base64:YOUR_KEY_HERE
     APP_DEBUG=false
     APP_URL=https://your-app.railway.app
     
     DB_CONNECTION=mysql
     DB_HOST=${{MYSQL.MYSQLHOST}}
     DB_PORT=${{MYSQL.MYSQLPORT}}
     DB_DATABASE=${{MYSQL.MYSQLDATABASE}}
     DB_USERNAME=${{MYSQL.MYSQLUSER}}
     DB_PASSWORD=${{MYSQL.MYSQLPASSWORD}}
     ```
7. **Generate APP_KEY:**
   - Run locally: `cd backend/lounge-link-api && php artisan key:generate --show`
   - Copy the output and paste as APP_KEY
8. **Deploy!**

#### Deploy Frontend (on Vercel):
- Follow Option 1 above
- Update API URL in `frontend/lounge-link-frontend/src/services/api.js`:
  ```javascript
  const API_URL = 'https://your-railway-backend.railway.app/api';
  ```

## Environment Variables Needed

### Backend (.env):
```env
APP_NAME=HU-LoungeLink
APP_ENV=production
APP_KEY=base64:YOUR_GENERATED_KEY
APP_DEBUG=false
APP_URL=https://your-backend-url.com

DB_CONNECTION=mysql
DB_HOST=your-db-host
DB_PORT=3306
DB_DATABASE=your-db-name
DB_USERNAME=your-db-user
DB_PASSWORD=your-db-password

SANCTUM_STATEFUL_DOMAINS=your-frontend-url.vercel.app
SESSION_DOMAIN=.your-backend-url.com
```

### Frontend:
Update `src/services/api.js`:
```javascript
const API_URL = 'https://your-backend-url.railway.app/api';
```

## Post-Deployment Steps

1. **Run Migrations:**
   - Railway: Automatically runs on deploy
   - Or manually: `php artisan migrate --force`

2. **Test the Application:**
   - Visit your frontend URL
   - Try registering a user
   - Test login functionality

3. **Configure CORS:**
   - Update `backend/lounge-link-api/config/cors.php`
   - Add your frontend domain to allowed origins

## Troubleshooting

### Frontend Issues:
- Check build logs in Vercel/Netlify dashboard
- Ensure API_URL is correct
- Check browser console for errors

### Backend Issues:
- Check Railway logs
- Verify database connection
- Ensure APP_KEY is set
- Check file permissions

## Cost Estimate

- **Vercel:** Free (hobby plan)
- **Netlify:** Free (starter plan)
- **Railway:** $5/month credit (free tier available)
- **Total:** FREE for small projects!

## Need Help?

If deployment fails:
1. Check the platform's logs
2. Verify all environment variables are set
3. Ensure database is connected
4. Check that APP_KEY is generated

---

**Ready to deploy?** Start with Option 1 (Vercel) for the frontend - it takes just 2 minutes!
