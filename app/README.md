<div align="center">

# 🎓 مدرسه عالی مهارتی ایران

### Iranian Skill Academy — Official Website

A modern, responsive, and production-grade React application built with Vite,
migrated from a collection of static HTML pages into a professional SPA.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

</div>

---

## ✨ Features

- 🚀 **Lightning Fast** — Vite-powered build with lazy-loaded pages
- 🌍 **Full RTL Support** — Native right-to-left layout for Persian/Farsi
- 📱 **Fully Responsive** — Seamless experience across all devices
- ⚡ **Client-Side Routing** — Smooth SPA navigation with React Router
- 🎨 **Modern UI** — Custom design system with CSS variables
- 🧩 **Modular Architecture** — Clean component-based structure
- 🔍 **Interactive Features** — Search, filtering, multi-step forms, modals
- 📦 **Optimized Bundles** — Code splitting per page for minimal load times

---

## 📸 Pages Overview

| Page | Description | Route |
|------|-------------|-------|
| 🏠 Home | Hero section, programs, why us, instructors, CTA | `/` |
| 📚 Courses | 18 courses across 6 categories with search & filter | `/courses` |
| 👨‍🏫 Teachers | 13 faculty profiles with grid/list view & modals | `/teachers` |
| 📰 News | News feed with sidebar, ticker, categories & search | `/news` |
| ℹ️ About | School story, values, timeline, team & partners | `/about` |
| 📞 Contact | Contact form, FAQ accordion, branches & map | `/contact` |
| 📝 Register | Multi-step registration with course picker & payment | `/register` |

---

## 🏗️ Project Structure

```
app/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navigation with active links
│   │   └── Footer.jsx          # Site-wide footer with links
│   ├── pages/
│   │   ├── HomePage.jsx        # Landing page with hero & sections
│   │   ├── AboutPage.jsx       # School story, values, timeline
│   │   ├── ContactPage.jsx     # Contact form, FAQ, branches
│   │   ├── CoursesPage.jsx     # Course catalog with search/filter
│   │   ├── NewsPage.jsx        # News feed with sidebar
│   │   ├── RegisterPage.jsx    # Multi-step registration wizard
│   │   └── TeachersPage.jsx    # Faculty directory with modals
│   ├── data/
│   │   ├── courses.js          # 18 courses, categories, comparison
│   │   ├── teachers.js         # 13 faculty profiles
│   │   └── news.js             # Featured, grid & list news items
│   ├── styles/
│   │   └── index.css           # Global styles & CSS variables
│   ├── hooks/                  # Custom React hooks
│   ├── App.jsx                 # Router & lazy loading config
│   └── main.jsx                # Entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎨 Design System

The project uses a custom design system built on CSS variables:

```css
:root {
  --navy:       #0B1F3A;   /* Primary dark */
  --navy2:      #162d50;   /* Primary dark variant */
  --gold:       #D4A017;   /* Accent color */
  --gold2:      #F0C040;   /* Accent hover */
  --light:      #F7F5F0;   /* Background */
  --white:      #FFFFFF;
  --gray:       #6B7280;   /* Text secondary */
  --light-gray: #E8E6E0;   /* Borders */
}
```

**Typography:** [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — A modern Persian/Arabic font family

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI library |
| Vite 6 | Build tool & dev server |
| React Router 7 | Client-side routing |
| ES Modules | Modern JavaScript imports |
| CSS Variables | Design tokens & theming |
| Lazy Loading | Code splitting per route |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/iranian-skill-academy.git

# Navigate to the project
cd iranian-skill-academy/app

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server
npm run dev

# Open in browser
# → http://localhost:5173
```

### Production Build

```bash
# Build for production
npm run build

# Preview the build
npm run preview
```

---

## 📋 Migration Report

This project was migrated from **7 standalone HTML files** into a modern React SPA.

### Before → After

| Aspect | Before | After |
|--------|--------|-------|
| Structure | 7 HTML files | 7 React page components |
| Styling | Inline `<style>` per file | Centralized CSS with variables |
| Navigation | `<a href="file.html">` | React Router `<Link>` |
| Interactivity | Vanilla JS / `onclick` | React state + hooks |
| Code Reuse | Copy-pasted nav/footer | Shared Navbar/Footer components |
| Data | Hardcoded in HTML | Dedicated data modules |
| Performance | Full page reloads | SPA with lazy loading |
| Search/Filter | DOM manipulation | React state-driven filtering |

### Components Extracted

- **Navbar** — Sticky navigation with `NavLink` active state
- **Footer** — Site-wide footer with route links

### Data Modules

- **courses.js** — 18 courses, 6 categories, comparison table data
- **teachers.js** — 13 faculty profiles with full metadata
- **news.js** — Featured news, grid cards, list cards, categories

---

## 📁 Original Files

The original HTML files are preserved in the project root for reference:

```
Project/
├── school_homepage.html
├── about_page.html
├── contact_page.html
├── courses_page.html
├── news_page.html
├── register_page.html
├── teachers_page.html
└── app/                  ← React application
```

---

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📄 License

This project was created as a university project. All rights reserved.

---

<div align="center">

**Built with ❤️ for Iranian Skill Academy**

*Designed by Taher Nassrollahi & Tara Afshin Moghadam*

</div>
