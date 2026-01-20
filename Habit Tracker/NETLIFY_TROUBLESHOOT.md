# Netlify Deploy Settings

## Build Settings
- **Build command:** Leave empty (no build needed)
- **Publish directory:** . (current directory)
- **Functions directory:** Leave empty

## Important
This is a static HTML/CSS/JS app. No build process required.

## If you get "Access Denied":

### Solution 1: Check Build Status
1. Go to Netlify Dashboard
2. Click on your site
3. Check "Deploys" tab
4. Make sure deploy is successful (green checkmark)

### Solution 2: Check Site Settings
1. Go to Site Settings
2. Under "Site details" → Check if site is set to "Public"
3. Under "Build & deploy" → Set publish directory to: `.` (dot)

### Solution 3: Re-deploy
1. Delete the site completely
2. Create new site
3. Drag & drop files again
4. Make sure to select ALL files including:
   - index.html
   - app.js
   - manifest.json
   - sw.js
   - All .mp3 files
   - All .svg files
   - netlify.toml

### Solution 4: Manual Settings
If drag & drop doesn't work:
1. Create new site from folder
2. In build settings, set:
   - Build command: (leave empty)
   - Publish directory: .
   - Functions: (leave empty)

### Solution 5: Use GitHub
1. Upload to GitHub repository
2. Connect Netlify to GitHub
3. Let Netlify auto-deploy

## After Deploy
Your site should be accessible at:
https://YOUR-SITE-NAME.netlify.app

If you still see "Access Denied", contact Netlify support or check:
- Site is not set to password-protected
- Site is not in team with restricted access
- Your Netlify account is active