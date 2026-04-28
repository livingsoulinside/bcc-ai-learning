# BCC AI Learning - Deploy in 5 Minutes

A modern, bilingual (English/中文) AI learning app built with React 18 + Vite 5. Zero backend, zero external APIs.

## 🚀 Features

✅ **5 Free Lessons** - AI fundamentals with detailed content
✅ **3 Locked Paid Modules** - Paywall demo included
✅ **Bilingual UI** - English & Chinese with instant toggle
✅ **Local Progress Tracking** - Auto-saves to localStorage
✅ **Mobile-First Design** - Phone-shaped UI on all devices
✅ **Dark Theme** - Navy + Cyan editorial aesthetic
✅ **Zero Dependencies** - React + Vite only (no Firebase, Stripe, OpenAI)
✅ **PWA Ready** - Install as app on mobile
✅ **Vercel Optimized** - Deploy in seconds

## 📁 Project Structure

```
bcc-ai-learning/
├── index.html           ← PWA meta tags, Google Fonts
├── package.json         ← React 18 + Vite 5
├── vite.config.js       ← SPA config
├── vercel.json          ← Deployment settings
├── src/
│   ├── main.jsx         ← React entry
│   ├── App.jsx          ← All views (150 lines, single file)
│   ├── styles.css       ← Complete styling
│   └── data/
│       └── courseData.js ← All lessons + translations
└── README.md
```

## 🏃 Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (auto-opens at localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 🌐 Deploy to Vercel (5 Steps)

### Option A: GitHub Push + Vercel Auto-Deploy

```bash
# 1. Initialize git
git init
git add .
git commit -m "feat: BCC AI Learning MVP"
git branch -M main

# 2. Create GitHub repo at https://github.com/new
# 3. Push to GitHub
git remote add origin https://github.com/YOUR-USERNAME/bcc-ai-learning.git
git push -u origin main

# 4. Go to vercel.com/new
# 5. Import the repo → click Deploy
```

**Done!** Your app is live at `https://bcc-ai-learning.vercel.app`

### Option B: Direct Vercel CLI Deploy

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy directly
vercel
```

Follow prompts and your app will be live immediately.

## 🎨 Design System

| Element | Color | Font |
|---------|-------|------|
| Primary Background | `#0f1b2e` (Navy) | Plus Jakarta Sans |
| Accent | `#00d9ff` (Cyan) | - |
| Premium Highlight | `#ffc107` (Gold) | - |
| Display (Titles) | - | Fraunces (italic serif) |
| Text | `#e0e8f0` (Light) | Plus Jakarta Sans |

## 📱 Mobile Viewport

- Phone frame simulation on desktop
- Full-screen mobile mode on devices
- Touch-optimized buttons (48px+)
- Scroll-friendly scrollbars

## 🌍 Internationalization

Toggle between English and Chinese instantly. All strings are in `src/data/courseData.js`:

```javascript
translations: {
  en: { ... },
  zh: { ... }
}
```

Add more languages by expanding this object.

## 💾 Local Storage

Progress auto-saves to browser localStorage:
- `bcc-progress`: Lesson completion status
- `bcc-premium`: Premium unlock status

Reset progress from Profile view.

## 🔧 Customization

### Add More Lessons

Edit `src/data/courseData.js`:

```javascript
lessons: [
  {
    id: 6,
    title_en: "Your Lesson Title",
    title_zh: "你的课程标题",
    description_en: "...",
    description_zh: "...",
    content_en: "...",
    content_zh: "..."
  }
]
```

### Change Colors

Edit `src/styles.css` `:root` variables:

```css
:root {
  --navy: #0f1b2e;
  --cyan: #00d9ff;
  --gold: #ffc107;
  /* ... */
}
```

## 🧪 Testing

- **Mobile**: Use browser DevTools (F12) → Toggle device toolbar
- **Production**: `npm run build` then `npm run preview`
- **Lighthouse**: Test PWA score, performance, accessibility

## 📊 Analytics Ready

Add Google Analytics by inserting this in `index.html` before `</body>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🛡️ Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- iOS Safari (14+)
- Android Chrome (latest)

## 📝 License

Open source. Use freely for education & commercial projects.

## 🚀 Next Steps

1. **Personalize**: Update course content with your lessons
2. **Monetize**: Integrate Stripe for real payments
3. **Backend**: Add Node/Firebase for user auth
4. **Analytics**: Connect Google Analytics
5. **Promote**: Share your deployment link

---

Built with ❤️ by BCC AI Learning Team
