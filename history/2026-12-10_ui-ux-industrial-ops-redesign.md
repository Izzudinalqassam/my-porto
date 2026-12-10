---
date: 2026-12-10
project: my-porto
tags: [devlog, react, ui-ux, industrial-ops, portfolio]
status: done
---
# Industrial Ops UI/UX Redesign for Recruiter Impact

## Tujuan
Mengubah tampilan dan UX portofolio menjadi gaya Industrial Ops / SRE Control Plane yang fokus untuk recruiter TechOps, Linux SysAdmin, dan DevOps.

## Perubahan
- `DESIGN_DIRECTION.md` & `src/index.css`: Mendokumentasikan arah visual Industrial Ops, menaikkan kontras `--text-muted` (`#8b9cb3`) dan hairline border, serta menambahkan `.hero-grid`, `.nav-actions-desktop`, `.timeline-line-desktop`, dan `.metric-highlight`.
- `src/components/ui/CommandPalette.jsx` & `src/components/Navbar.jsx`: Menambahkan modal Command Palette (`Ctrl+K` / `Cmd+K`) untuk navigasi cepat, download CV, salin email, buka GitHub/Credly, serta tombol sticky `Resume.pdf` di desktop & mobile navbar.
- `src/components/sections/HeroSection.jsx`: Mengubah Hero menjadi layout 2 kolom — pitch + CTA + 12-icon `TechStackStrip` di kiri, dan panel `OpsTelemetryPanel` bergaya terminal/Grafana (beserta counter `100+`, `20+`, `100+`) di kanan; menghapus ambient blob, floating badges, scan line, dan anim-shimmer.
- `src/data/projects.js` & `src/components/sections/ProjectsSection.jsx`: Menambahkan `featuredCaseStudies` (3 studi kasus produksi) di atas grid GitHub Repositories, serta menyembunyikan repo latihan/kuliah secara default dengan toggle `Show learning repos (+N)`.
- `src/App.jsx`: Menyembunyikan section `Articles` (Web3 & Prompt Engineering lama) dari halaman utama sambil mempertahankan rute `/articles` dan `/article/:id`.
- `ExperienceSection.jsx`, `AboutSection.jsx`, `EducationSection.jsx`, `SkillsSection.jsx`, `Contact.jsx`: Menghapus efek 3D tilt, menebalkan angka metrik dampak di Experience, dan menaikkan kontras teks sekunder ke `#8b9cb3`.
- `SYSTEM_MAP.md` & `history.md`: Memperbarui dokumentasi arsitektur dan log perubahan.

## Command penting
```bash
cd /home/rosemary/my-porto && npx eslint src/App.jsx src/data/projects.js src/components/Navbar.jsx src/components/ui/CommandPalette.jsx src/components/sections/HeroSection.jsx src/components/sections/AboutSection.jsx src/components/sections/ExperienceSection.jsx src/components/sections/EducationSection.jsx src/components/sections/ProjectsSection.jsx src/components/sections/SkillsSection.jsx src/components/Contact.jsx
cd /home/rosemary/my-porto && npm run build
```

## Verifikasi
- `npx eslint ...`: `0` error pada `App.jsx`, `projects.js`, dan `CommandPalette.jsx`; `8` error pre-existing pada 8 file Framer Motion (`motion` JSX `no-unused-vars`), nol error baru.
- `npm run build`: Berhasil (`vite v6.3.5`, `2263 modules transformed`, `✓ built in 3.79s`, menghasilkan `dist/index.html`, `dist/assets/index-ZMzgRbsZ.css`, `dist/assets/index-Bud7tq6H.js`).

## Rollback
```bash
cd /home/rosemary/my-porto && git checkout -- src/ index.html SYSTEM_MAP.md
```

## Catatan / TODO
- Commit & push ke `master`, lalu jalankan `npm run deploy` agar update tayang di `https://izzudinalqassam.github.io/my-porto/`.
- Tambahkan 1-line Description pada repo `ansible-rosemary` dan `dashboard-ops` di GitHub agar kartu live GitHub terlihat lebih informatif.
