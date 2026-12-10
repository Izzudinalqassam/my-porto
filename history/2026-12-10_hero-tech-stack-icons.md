---
date: 2026-12-10
project: my-porto
tags: [devlog, react, hero, tech-stack, devicon]
status: done
---
# Add Tech Stack Icon Strip to Hero Section

## Tujuan
Menampilkan baris ikon Tech Stack di section Hero portofolio agar sesuai dengan GitHub profile overview (`Izzudinalqassam`).

## Perubahan
- `src/components/sections/HeroSection.jsx`: Menambahkan `TECH_STACK` dan komponen `TechStackStrip` di bawah tombol CTA Hero (sebelum lokasi) berisi 12 ikon Devicon: Linux, Ubuntu (`ubuntu-original.svg` agar jelas di dark mode), Red Hat Enterprise Linux, Docker, Ansible, Git, Python, Prometheus, Grafana, PostgreSQL, MySQL, dan Google Cloud, lengkap dengan efek hover dan label nama interaktif `// tech_stack › <nama>`.
- `history.md`: Prepend catatan perubahan terbaru.

## Command penting
```bash
cd /home/rosemary/my-porto && npx eslint src/components/sections/HeroSection.jsx
cd /home/rosemary/my-porto && npm run build
```

## Verifikasi
- `npx eslint src/components/sections/HeroSection.jsx`: Hanya 1 error pre-existing (`motion` JSX `no-unused-vars`, sama seperti seluruh komponen lain di repo), tidak ada error/warning baru.
- `npm run build`: Berhasil (`vite v6.3.5`, `2263 modules transformed`, `✓ built in 4.27s`, menghasilkan `dist/index.html`, `dist/assets/index-DGO6g2I3.css`, `dist/assets/index-LUUsAo4q.js`).

## Rollback
```bash
cd /home/rosemary/my-porto && git checkout -- src/components/sections/HeroSection.jsx
```

## Catatan / TODO
- Commit & push perubahan ke `master`, lalu jalankan `npm run deploy` agar tayang di `https://izzudinalqassam.github.io/my-porto/`.
