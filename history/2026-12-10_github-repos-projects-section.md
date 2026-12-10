---
date: 2026-12-10
project: my-porto
tags: [devlog, react, github-api, portfolio]
status: done
---
# Replace Projects Section with Live GitHub Repositories

## Tujuan
Menghapus daftar proyek statis lama di section Projects dan menggantinya dengan repository GitHub publik `Izzudinalqassam` secara langsung via GitHub REST API dengan fallback snapshot.

## Perubahan
- `src/data/projects.js`: Menghapus proyek lama (`Izzudin-API-Codeigniter4`, dll.) dan menggantinya dengan snapshot 23 repository publik non-fork, non-archived terbaru dari GitHub API.
- `src/services/github.js`: Menambahkan service `fetchGithubRepos` untuk mengambil repo publik dari `https://api.github.com/users/Izzudinalqassam/repos?sort=pushed&per_page=100`, menyaring fork/archived/profile repo, sanitasi URL (`http`/`https`), caching `sessionStorage` 10 menit, dan fallback ke `src/data/projects.js` bila offline/rate-limited.
- `src/components/sections/ProjectsSection.jsx`: Menulis ulang tampilan Projects menjadi `GitHub Repositories` dengan status sumber (`Live from GitHub` / `Cached snapshot`), filter bahasa dinamis, loading skeleton, tampilan awal 6 repo + tombol `Show All Repositories (N)` / `Show Less`, serta link `Repo` dan `Demo` (jika `homepage` tersedia).
- `SYSTEM_MAP.md` & `history.md`: Memperbarui dokumentasi arsitektur dan log perubahan folder.

## Command penting
```bash
cd /home/rosemary/my-porto && npx eslint src/services/github.js src/data/projects.js src/components/sections/ProjectsSection.jsx
cd /home/rosemary/my-porto && npm run build
grep -rn "Izzudin-API-Codeigniter4" src/
```

## Verifikasi
- `npx eslint src/services/github.js src/data/projects.js src/components/sections/ProjectsSection.jsx`: 0 error pada `github.js` & `projects.js`; 1 error pre-existing pada `ProjectsSection.jsx` (`motion` JSX `no-unused-vars`, sama seperti komponen lain di repo).
- `npm run build`: Berhasil (`vite v6.3.5`, `2263 modules transformed`, `✓ built in 6.25s`, menghasilkan `dist/index.html`, `dist/assets/index-DGO6g2I3.css`, `dist/assets/index-ZRY7APW0.js`).
- `grep -rn "Izzudin-API-Codeigniter4" src/`: `NO_OLD_PROJECT_FOUND`.

## Rollback
```bash
cd /home/rosemary/my-porto && git checkout -- src/data/projects.js src/components/sections/ProjectsSection.jsx && rm -f src/services/github.js
```

## Catatan / TODO
- Commit & push perubahan ke `master`, lalu jalankan `npm run deploy` agar update tayang di `https://izzudinalqassam.github.io/my-porto/` (branch `gh-pages`).
