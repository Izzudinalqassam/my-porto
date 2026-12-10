---
date: 2026-12-10
project: my-porto
tags: [devlog, react, vite, portfolio, cv-sync]
status: done
---
# Sync Portfolio Content with Latest CV

## Tujuan
Menyelaraskan seluruh konten portofolio (`my-porto`) dengan CV terbaru Izzudin Alqassam (TechOps Engineer | Linux System Administration | DevOps).

## Perubahan
- `src/data/experiences.js`: Menyesuaikan 5 role pengalaman beserta deskripsi, skill tags, urutan kronologis, dan memperbaiki tanggal `IT Support` di PT Prima Unggul Persada (`May 2024 - September 2024`).
- `src/data/education.js`: Memperbarui lokasi S1 menjadi `Cikarang, Indonesia`, menyelaraskan highlights/achievements S1 (GPA 4.00, MSIB Batch 5 & 7), serta menambahkan `credentialUrl` Credly untuk `Juara GCP Season 12`.
- `src/data/skills.js`: Merapikan kategori skill menjadi 4 kelompok utama (`Core Skills`, `DevOps & Development`, `Monitoring & Databases`, `Cloud, Networking & Security`) sesuai CV terbaru.
- `src/components/sections/HeroSection.jsx`: Memperbarui role typewriter, summary, dan stat boxes (`100+ Linux Servers`, `20+ Docker Services`, `100+ Monitored Components`, `4.00 GPA`).
- `src/components/sections/AboutSection.jsx`: Memperbarui ringkasan profil, metrik terverifikasi (`100+`, `100+`, `20+`, `24/7`), 4 kartu kompetensi, dan 4 sertifikasi termasuk tautan Credly untuk Juara GCP Season 12.
- `src/components/sections/ExperienceSection.jsx` & `src/components/sections/SkillsSection.jsx`: Menyelaraskan subtitle section.
- `src/components/sections/EducationSection.jsx`: Menambahkan tombol/tautan verifikasi kredensial eksternal (`credentialUrl`).
- `src/components/Contact.jsx`: Menyelaraskan target role pada subtitle dan menambahkan profil Credly Badges ke `socialLinks`.
- `index.html`: Memperbarui `<title>` menjadi `Izzudin Alqassam — TechOps & DevOps Engineer`.
- `cv_alqa.md`, `SYSTEM_MAP.md`, `history.md`: Sinkronisasi CV markdown serta dokumentasi arsitektur dan change log folder.

## Command penting
```bash
cd /home/rosemary/my-porto && npm run lint
cd /home/rosemary/my-porto && npm run build
grep -rnE "50\+|Fresh graduated|May 2023|99\.9%|70%|60%" src/
```

## Verifikasi
- `npm run lint`: Exit code 1 karena 28 temuan pre-existing (`no-unused-vars` untuk `motion` JSX di seluruh komponen serta file yang tidak disentuh seperti `App.jsx` dan `ArticlesPage.jsx`); tidak ada lint error baru dari kode yang diubah.
- `npm run build`: Berhasil (`vite v6.3.5`, `2262 modules transformed`, `✓ built in 8.61s`, menghasilkan `dist/index.html`, `dist/assets/index-DGO6g2I3.css`, `dist/assets/index-unS0wLc4.js`).
- `grep` stale-string check: Nol kecocokan pada konten teks data/komponen (`70%`/`60%` hanya muncul pada CSS radial-gradient stops di `HeroSection.jsx` dan `src/index.css`).

## Rollback
```bash
cd /home/rosemary/my-porto && git checkout -- index.html cv_alqa.md src/
```

## Catatan / TODO
- Ganti file PDF unduhan di `public/resumes/GENERAL_CV_ALQA.pdf` jika ingin tombol Resume mengunduh versi PDF CV terbaru.
- Mirror history ini ke `$WIKI_LLM_DIR` dan `$OBSIDIAN_VAULT` setelah path environment-nya dikonfirmasi user.
