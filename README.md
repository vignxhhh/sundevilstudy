<div align="center">

# 😈 SunDevilStudy

**An engineering study platform for Arizona State University students: course-aligned lessons,
flashcards, practice tests and progress tracking in one place.**

[![Live site](https://img.shields.io/badge/live-sundevilstudy.lovable.app-8C1D40?style=for-the-badge)](https://sundevilstudy.lovable.app)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000)

</div>

---

## Why I built it

ASU engineering students study from slides, PDFs and videos scattered across many sites. I wanted
one place where every course has structured lessons, key points, flashcards and practice questions,
and where progress tracks itself, so a student can pick up exactly where they left off.

## What it does

- **150+ lessons across 25+ engineering courses** in 7 disciplines (computer science and engineering,
  electrical, mechanical and aerospace, industrial, math, physics, chemistry and biology)
- **Study tools:** flashcards with adaptive review, practice tests, formula sheets, an exam-cram mode,
  a study timer and focus mode
- **Progress tracking:** per-course progress, study streaks, a study heatmap, achievements and bookmarks
- **Fast search** across every course and lesson (fuzzy matching with Fuse.js), plus a command palette
- **Voice lectures** that read lessons aloud with the browser's speech synthesis, plus a progress dashboard
- Works on desktop and mobile, with light and dark themes and offline downloads

## Under the hood

| Layer | Choice |
|---|---|
| UI | React 18 + TypeScript, Tailwind CSS, shadcn/ui (Radix primitives), Framer Motion |
| Routing and data | React Router, TanStack Query |
| Content | Typed course modules in `src/data/`, with a content ingestion and deduplication pipeline so courses merge without duplicate lessons |
| Search | Fuse.js |
| Charts | Recharts |
| Build | Vite, with a sitemap generator in `scripts/` |

```
src/
├── pages/        Home, subject, course, study mode, practice tests, study hub
├── components/   ~80 components: flashcards, timers, dashboards, lesson renderer, simulators
├── data/         Course content, organised by discipline
├── hooks/        Progress, streaks, bookmarks, settings
└── lib/          Shared utilities
```

## Run it locally

```sh
git clone https://github.com/vignxhhh/sundevilstudy.git
cd sundevilstudy
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:8080).

---

**Author:** [Vigneshwar Patcheappane](https://www.linkedin.com/in/vigneshwar-patcheappane-1a9180273/) · Computer Engineering, Arizona State University.
Built with help from the Lovable builder and AI coding tools.
