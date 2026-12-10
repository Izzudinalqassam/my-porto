# SYSTEM_MAP.md — Portfolio Website (`my-porto`)

## Overview
Personal portfolio React + Vite SPA for **Izzudin Alqassam** (TechOps Engineer | Linux System Administration | DevOps), deployed under base path `/my-porto/`.

## Entry Points & Routing
- [index.html](file:///home/rosemary/my-porto/index.html) — HTML root, sets `<base href="/my-porto/">` and page `<title>`.
- [src/main.jsx](file:///home/rosemary/my-porto/src/main.jsx) — React root mount.
- [src/App.jsx](file:///home/rosemary/my-porto/src/App.jsx) — `BrowserRouter` (`basename="/my-porto"`) with routes `/`, `/articles`, `/article/:id`.

## UI Structure (Flow: `App.jsx` -> Wrapper -> Section -> Data)
- `Navbar` ([src/components/Navbar.jsx](file:///home/rosemary/my-porto/src/components/Navbar.jsx)) — fixed scroll-aware navigation.
- `Hero` -> [src/components/sections/HeroSection.jsx](file:///home/rosemary/my-porto/src/components/sections/HeroSection.jsx) — headline, typewriter roles, summary, stat counters, CV download (`/my-porto/resumes/GENERAL_CV_ALQA.pdf`).
- `About` -> [src/components/sections/AboutSection.jsx](file:///home/rosemary/my-porto/src/components/sections/AboutSection.jsx) — professional summary, verified operational metrics, 4 core competency cards, 4 certifications (including Credly verification link).
- `Experience` -> [src/components/sections/ExperienceSection.jsx](file:///home/rosemary/my-porto/src/components/sections/ExperienceSection.jsx) -> [src/data/experiences.js](file:///home/rosemary/my-porto/src/data/experiences.js) — 5 roles from Feb 2025–Present back to Aug 2023.
- `Education` -> [src/components/sections/EducationSection.jsx](file:///home/rosemary/my-porto/src/components/sections/EducationSection.jsx) -> [src/data/education.js](file:///home/rosemary/my-porto/src/data/education.js) — S1 IT (GPA 4.00) & Juara GCP Season 12 with Credly verification link.
- `Projects` -> [src/components/sections/ProjectsSection.jsx](file:///home/rosemary/my-porto/src/components/sections/ProjectsSection.jsx) -> [src/services/github.js](file:///home/rosemary/my-porto/src/services/github.js) -> GitHub REST API (`api.github.com`) & fallback [src/data/projects.js](file:///home/rosemary/my-porto/src/data/projects.js) — live public GitHub repositories with language filter and sessionStorage cache.
- `Articles` -> [src/components/Articles.jsx](file:///home/rosemary/my-porto/src/components/Articles.jsx), [src/pages/ArticlesPage.jsx](file:///home/rosemary/my-porto/src/pages/ArticlesPage.jsx), [src/pages/ArticleDetail.jsx](file:///home/rosemary/my-porto/src/pages/ArticleDetail.jsx) -> `src/content/articles/*.md`.
- `Skills` -> [src/components/sections/SkillsSection.jsx](file:///home/rosemary/my-porto/src/components/sections/SkillsSection.jsx) -> [src/data/skills.js](file:///home/rosemary/my-porto/src/data/skills.js) — 4 technical skill categories + languages.
- `Contact` -> [src/components/Contact.jsx](file:///home/rosemary/my-porto/src/components/Contact.jsx) — email, phone, location, GitHub, LinkedIn, Credly badges.

## Shared Hooks, Utils & Assets
- [src/services/github.js](file:///home/rosemary/my-porto/src/services/github.js) — fetches public non-fork, non-archived GitHub repos (`api.github.com`) with 10m `sessionStorage` cache and snapshot fallback.
- [src/hooks/useAnimations.js](file:///home/rosemary/my-porto/src/hooks/useAnimations.js) — `useTypewriter`, `useCountUp`, `useTilt`.
- [src/utils/constants.js](file:///home/rosemary/my-porto/src/utils/constants.js) — shared color/animation/social constants.
- `public/resumes/` — static resume PDF assets (`GENERAL_CV_ALQA.pdf`, `IT-Izzudin.pdf`).
- [cv_alqa.md](file:///home/rosemary/my-porto/cv_alqa.md) — markdown source mirror of the current CV.

## Build & Validation Commands
- Lint: `npm run lint`
- Build: `npm run build`
- Dev server: `npm run dev`
- Deploy (GitHub Pages): `npm run deploy`
