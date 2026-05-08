# Esther Maduabuchi — Portfolio Website

A state-of-the-art 3D portfolio built with React, Vite, Three.js, Framer Motion, and Tailwind CSS.

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
npm run preview
```

---

## Required npm packages (auto-installed with `npm install`)

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `vite` + `@vitejs/plugin-react` | Build tool |
| `tailwindcss` | Utility CSS |
| `framer-motion` | Page & scroll animations |
| `three` | 3D engine |
| `@react-three/fiber` | React renderer for Three.js |
| `@react-three/drei` | Three.js helpers (Stars, Float, OrbitControls) |
| `react-icons` | Icon library |

---

## Replacing Placeholders

### Add your profile photo

1. Place your image at `src/assets/profile.jpg` (any format: jpg, png, webp)
2. Open `src/components/About.jsx`
3. Find the comment block near the photo placeholder and follow the instructions there:
   ```jsx
   import profilePhoto from '../assets/profile.jpg'
   // ...
   <img src={profilePhoto} alt="Esther Maduabuchi" className="w-full h-full object-cover" />
   ```

### Add project screenshots

1. Add images to `src/assets/projects/project1.jpg`, etc.
2. Open `src/data/projects.js`
3. Add an `image` field to each project and reference it in `Projects.jsx`

### Update contact links

All contact details are already set in:
- `src/components/Contact.jsx` — form + social links
- `src/components/Footer.jsx` — footer social icons

### Connect the contact form

The form currently simulates a submission. To send real emails:
- **Option A:** Use [Formspree](https://formspree.io) — replace `handleSubmit` to `fetch('https://formspree.io/f/YOUR_ID', ...)`
- **Option B:** Use [EmailJS](https://emailjs.com) — add their SDK and call `emailjs.send(...)`

---

## Folder Structure

```
portfolio/
├── public/
├── src/
│   ├── assets/          ← Add your profile photo here
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx         ← 3D floating shapes background
│   │   ├── About.jsx        ← Bio + specialty cards
│   │   ├── Skills.jsx       ← Animated skill badges
│   │   ├── Projects.jsx     ← Project cards
│   │   ├── Experience.jsx   ← What I Do section
│   │   ├── Scene3D.jsx      ← Interactive atomic 3D scene
│   │   ├── Contact.jsx      ← Form + social links
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── projects.js
│   │   └── skills.js
│   ├── ThemeContext.jsx  ← Dark/light mode context
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Notes

- **Theme:** Defaults to dark mode. Preference is saved to `localStorage`.
- **3D Performance:** The 3D scenes use `dpr={[1, 1.5]}` and `antialias: false` to stay smooth on all devices. The Hero background runs at half device pixel ratio on high-DPI screens.
- **Mobile:** Fully responsive. The Navbar collapses to a hamburger menu. The 3D scene is touch-interactive.
- **Font:** Inter (headings/body) and JetBrains Mono (labels/code) — both loaded from Google Fonts.
