# Deploy to Netlify

## Quick Deploy

1. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com) and sign in
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repo, or use "Deploy manually" (drag & drop)

2. **Build settings** (already in `netlify.toml`)
   - Base directory: `resume`
   - Build command: `npm run build`
   - Publish directory: `resume/dist`

3. **For Git deploy:** Push your repo. Netlify will auto-detect `netlify.toml`.

4. **For manual deploy:**
   - Run: `cd resume && npm run build`
   - Drag the `resume/dist` folder to Netlify's deploy zone

## Before Upload – Remove Irrelevant Files

To keep the project clean for the client, delete these before uploading:

- **original/** – Backup folder (delete manually if you get permission errors)
- **Root duplicates** (optional – not used by the build):
  - `index.html`, `resume.html`, `projects.html`, `about.html`, `contact.html`
  - `banking.html`, `housing.html`, `go-green.html`
  - `assets/` (at project root)

The build only uses:
- `resume/` – React app
- `public/` – Static files (project case studies, assets)

## Deploy to Hostinger (or any Apache host)

The same build works on Netlify and Hostinger. If the site is at **domain root** (e.g. `https://yourdomain.com/`):

1. Build: `cd resume && npm run build`
2. Upload the **contents** of `resume/dist` to your web root (e.g. `public_html`).
3. Ensure `.htaccess` is uploaded (it’s in `dist` from `public/`). It enables SPA routing and works in subdirectories.

If the site is in a **subdirectory** (e.g. `https://yourdomain.com/portfolio/`):

1. Build with base URL: `cd resume && VITE_BASE_URL=/portfolio/ npm run build`
2. Upload the contents of `resume/dist` into that subdirectory (e.g. `public_html/portfolio/`).
3. In that folder, edit `.htaccess` and set `RewriteBase /portfolio/` (match your subdirectory).

The app uses a configurable base URL so assets and routes work the same on Netlify and Hostinger.

## Site URLs After Deploy

- Home: `https://yoursite.netlify.app/`
- Work: `https://yoursite.netlify.app/#/projects`
- Resume: `https://yoursite.netlify.app/#/resume`
- Casefile: `https://yoursite.netlify.app/#/about`
- Contact: `https://yoursite.netlify.app/#/contact`
- Project pages: `https://yoursite.netlify.app/housing.html`, `banking.html`, `go-green.html`
