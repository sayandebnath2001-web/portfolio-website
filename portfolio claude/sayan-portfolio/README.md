# Sayan Debnath — Portfolio Website

A highly interactive, dark-themed 3D portfolio built with **Next.js**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Tech Stack
- **Next.js 14** — React framework
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **react-type-animation** — Typewriter effect
- **react-countup** — Animated counters
- **react-intersection-observer** — Scroll-triggered animations

---

## ⚡ Deploy to Vercel (Step-by-Step)

### Option 1: GitHub → Vercel (Recommended)

1. **Create a GitHub repo**
   - Go to https://github.com/new
   - Name it `sayan-portfolio` (or any name)
   - Click "Create repository"

2. **Upload this project to GitHub**
   ```bash
   cd sayan-portfolio
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/sayan-portfolio.git
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to https://vercel.com
   - Sign in with GitHub
   - Click **"Add New Project"**
   - Import your `sayan-portfolio` repo
   - Click **"Deploy"** (no extra config needed!)
   - ✅ Your site is live in ~2 minutes!

4. **Custom Domain (Optional)**
   - In Vercel dashboard → Domains → Add `sayandebnath.com`

---

### Option 2: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Inside project folder
cd sayan-portfolio
vercel

# Follow prompts → your site goes live!
```

---

## 🖥️ Run Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open http://localhost:3000
```

---

## 📁 Project Structure

```
sayan-portfolio/
├── components/
│   ├── Navbar.js       — Sticky nav with mobile menu
│   ├── Hero.js         — Animated hero + particle canvas
│   ├── About.js        — Timeline + achievements
│   ├── Stats.js        — Animated counters + funnel + map
│   ├── Skills.js       — Skill bars + radar chart
│   ├── Projects.js     — Filterable cards + modal
│   ├── Contact.js      — Contact form + info
│   └── Footer.js       — Footer links
├── pages/
│   ├── _app.js         — Global app + cursor effect
│   └── index.js        — Main page
├── public/
│   ├── profile.jpg     — Your photo
│   └── sayan-cv.pdf    — Replace with your actual CV
├── styles/
│   └── globals.css     — Custom CSS + animations
├── package.json
├── tailwind.config.js
└── next.config.js
```

---

## 🔧 Customization

### Replace CV
Put your actual resume PDF at:
```
public/sayan-cv.pdf
```

### Update Social Links
Edit `components/Contact.js`:
```js
{ label: 'LinkedIn', href: 'https://linkedin.com/in/YOUR_PROFILE' },
{ label: 'GitHub', href: 'https://github.com/YOUR_USERNAME' },
```

### Update Project Links
Edit `components/Projects.js` — update `instagram` and `website` fields in the `projects` array.

---

## ✨ Features
- 🌑 Dark theme with neon cyan & amber accents
- ✨ Particle network background animation
- 🎯 Animated counters (50+ Projects, 100+ Sales, 3+ Years)
- 📊 Sales conversion funnel visualization
- 🗺️ Kolkata & Howrah project impact map
- 🕸️ SVG radar chart for skills
- 🃏 3D tilt project cards with modal popup
- 🔤 Typewriter headline animation
- 📱 Fully mobile responsive
- ⬇️ Resume download button
- 💬 Contact form
- 🖱️ Custom cursor glow effect
