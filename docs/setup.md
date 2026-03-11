# Setup & Deploy Guide

## Run Locally (VSCode + Live Server)

**Step 1 — Install VSCode**
Download from https://code.visualstudio.com (free)

**Step 2 — Install Live Server extension**
1. Open VSCode
2. Click the Extensions icon (left sidebar, looks like 4 squares)
3. Search: `Live Server`
4. Install by Ritwick Dey (the one with 40M+ downloads)

**Step 3 — Open the project**
1. File → Open Folder → select the `nebula-cosmica` folder
2. You'll see all files in the left panel

**Step 4 — Launch**
1. Right-click `site/index.html` in the file panel
2. Click **"Open with Live Server"**
3. Your browser opens at `http://127.0.0.1:5500/site/`
4. Every time you save a file, the browser refreshes automatically

---

## Deploy Free (Netlify — Recommended)

No account needed for first deploy.

1. Go to https://netlify.com
2. Drag the **`site/`** folder onto the deploy zone on the homepage
3. Netlify gives you a free URL like `https://random-name.netlify.app`
4. To use a custom domain: Netlify → Domain settings → Add custom domain

**To update the site:** drag the `site/` folder again. Or connect to GitHub for auto-deploy.

---

## Deploy via GitHub Pages (Free)

1. Push this whole repo to GitHub (public repository)
2. GitHub → Settings → Pages
3. Source: **Deploy from branch**
4. Branch: `main` · Folder: `/site`
5. Save — site goes live at `https://your-username.github.io/nebula-cosmica`

---

## Push to GitHub (First Time)

```bash
# In your terminal, from inside the nebula-cosmica folder:

git init
git add .
git commit -m "Initial commit — Nebula Cósmica website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nebula-cosmica.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

**Future updates:**
```bash
git add .
git commit -m "Update services section"
git push
```
