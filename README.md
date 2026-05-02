# Minal Restaurant & BBQ — Website

A premium, conversion-focused restaurant website for **Minal Restaurant and BBQ**, Mardan, Pakistan.

---

## 📁 Project Structure

```
minal-restaurant/
├── index.html              ← Main HTML page
├── assets/
│   ├── css/
│   │   └── style.css       ← All styles
│   └── js/
│       └── main.js         ← Interactions & animations
├── vercel.json             ← Vercel deployment config
└── README.md
```

---

## 🚀 Deploy to Vercel via GitHub

### Step 1 — Push to GitHub

1. Create a new repository on [github.com](https://github.com/new)
2. Open a terminal and run:

```bash
git init
git add .
git commit -m "Initial commit: Minal Restaurant website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/minal-restaurant.git
git push -u origin main
```

### Step 2 — Deploy with Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `minal-restaurant` repository
4. Leave all settings as default — Vercel auto-detects static sites
5. Click **"Deploy"**

✅ Your site will be live at `https://minal-restaurant.vercel.app` (or your custom domain)

### Step 3 — (Optional) Custom Domain

In your Vercel project dashboard → **Settings → Domains** → add your custom domain.

---

## 🛠 Local Development

No build tools needed. Just open `index.html` in your browser, or use a simple local server:

```bash
# Python
python -m http.server 3000

# Node (if you have npx)
npx serve .
```

Then visit `http://localhost:3000`

---

## 📞 Contact Info (edit in index.html)

| Field        | Value                              |
|--------------|------------------------------------|
| Phone        | +92 334 0066626                    |
| Address      | Baghdada Rd, Sikandari Hoti, Mardan|
| Hours        | Open Daily — Closes 11 PM          |

---

## ✏️ How to Edit Content

- **Text / Content** → Edit `index.html`
- **Colors / Fonts / Layout** → Edit `assets/css/style.css` (CSS variables at top of file)
- **Animations / Behavior** → Edit `assets/js/main.js`

---

Built with pure HTML, CSS & JavaScript — no frameworks, no dependencies.
