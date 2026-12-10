# History

## 2026-12-10 23:40 — Add Tech Stack icon strip to Hero section
- **Status:** done
- **Diubah:** `src/components/sections/HeroSection.jsx` — menambahkan komponen `TechStackStrip` berisi 12 ikon Devicon (Linux, Ubuntu, Red Hat Enterprise Linux, Docker, Ansible, Git, Python, Prometheus, Grafana, PostgreSQL, MySQL, Google Cloud) di bawah tombol CTA Hero sesuai GitHub profile overview.
- **Blocker:** none
- **Last State / Next Step:** Build terverifikasi; perlu `git commit`/`push` dan `npm run deploy` agar tayang di `gh-pages`.

## 2026-12-10 23:28 — Replace Projects section with live GitHub repositories
- **Status:** done
- **Diubah:** `src/data/projects.js`, `src/services/github.js`, `src/components/sections/ProjectsSection.jsx`, `SYSTEM_MAP.md` — menghapus proyek statis lama (`Izzudin-API-Codeigniter4`, dll.) dan menggantinya dengan live fetch public GitHub repos (`api.github.com/users/Izzudinalqassam/repos`) + filter bahasa + fallback snapshot 23 repo publik terbaru.
- **Blocker:** none
- **Last State / Next Step:** Build terverifikasi; perlu `npm run deploy` agar live di branch `gh-pages`.

## 2026-12-10 18:20 — Sync portfolio content with latest CV
- **Status:** done
- **Diubah:** `src/data/experiences.js`, `src/data/education.js`, `src/data/skills.js`, `src/components/sections/HeroSection.jsx`, `src/components/sections/AboutSection.jsx`, `src/components/sections/ExperienceSection.jsx`, `src/components/sections/EducationSection.jsx`, `src/components/sections/SkillsSection.jsx`, `src/components/Contact.jsx`, `index.html`, `cv_alqa.md`, `SYSTEM_MAP.md` — menyelaraskan seluruh data, metrik, sertifikasi, urutan/tanggal pengalaman, dan ringkasan profil dengan CV terbaru.
- **Blocker:** none (catatan: `public/resumes/GENERAL_CV_ALQA.pdf` masih memakai file PDF lama; `WIKI_LLM_DIR` dan `OBSIDIAN_VAULT` belum diset di environment).
- **Last State / Next Step:** Seluruh konten web & markdown CV sudah sinkron dan terverifikasi via lint & build; selanjutnya tinggal ganti file `public/resumes/GENERAL_CV_ALQA.pdf` bila ingin PDF unduhan ikut terbaru.
