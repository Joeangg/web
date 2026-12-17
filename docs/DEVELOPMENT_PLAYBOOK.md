# DEVELOPMENT_PLAYBOOK — resep perubahan GOin (hemat token)

Konteks proyek ada di [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md). Gunakan bab yang relevan saja.

## A. Menambah / mengubah lesson atau konten soal
1. Edit SATU file master: `content/courses.json` (struktur: `courses[].units[].lessons[].challenges[]`; bidang challenge: `type`, `prompt`, `code_snippet`, `options_json`, `correct_answer` (`value` atau `sequence`), `explanation`, `order_index`).
2. Jalankan `npm run content:build` — salinan `frontend/src/content/courses.json` dan `services/content-service/database/seeders/content/courses.json` ditulis ulang.
3. Jalankan `npm run content:check` (harus PASS) lalu build frontend.
4. Escape di JSON: kutip ganda internal ditulis `\"`; newline sebagai `\n`.

## B. Menambah kursus baru (mis. materi ketiga)
1. Tambahkan objek kursus baru pada `courses` di `content/courses.json` (slug unik, meta, units/lessons/challenges seperti biasa).
2. Pada `frontend/src/services/api.js`, tambahkan basis id agar localStorage lama tetap stabil: `COURSE_IDS`, `UNIT_ID_BASE`, `LESSON_ID_BASE`, `CHALLENGE_ID_BASE` untuk slug baru.
3. Jalankan `content:build` + `content:check`; seeder backend (`ContentCourseSeeder`) otomatis memuat kursus baru tanpa perubahan kode.
4. `npm --prefix frontend run build` → commit.

## C. Mengubah UI / menambah layar
1. Semua mode dideklarasikan di `App.jsx` dalam `AnimatePresence mode="wait"`; tambahkan state/mode + render `PageTransition`.
2. Komponen layar taruh di `frontend/src/features/{nama}/`; gaya pakai `.glass-card`, gradasi Tailwind, tombol `TactileButton`/`Pressable` (efek tekan sudah bawaan).
3. Ikon lucide-react; animasi framer-motion (`variants` + `staggerChildren`); hindari GSAP/Lenis (dihapus).
4. Perubahan offset posisi node: pakai margin, bukan class translate (bentrok inline transform framer).

## D. Mengubah gamifikasi / progres
1. Logika server: `app/Services/GamificationService.php` (+ controller `ProgressController`, route di `routes/api.php`).
2. Jaga invarian XP (lihat PROJECT_CONTEXT): abaikan `base_xp`, klem combo ≤5, `awarded_xp=0` untuk lesson yang sudah selesai, streak hanya dimutakhirkan saat penyelesaian pertama.
3. Sisi klien: `useGameStore.js` (persist) — tambahkan field + aksi; panggilan dari `QuizArena.handleNext` dan flusher di `App.jsx`.
4. Uji ulang smoke test backend (lihat G) — dua cek XP dan cek dobel harus tetap PASS.

## E. Menjalankan & menguji backend (Docker)
```powershell
docker compose up -d --build backend           # auto: composer, migrate, seed, serve :8001 (internal)
docker compose cp scripts/verify_api.php backend:/tmp/verify_api.php
docker compose exec backend php /tmp/verify_api.php   # harus 16 PASS
docker compose exec backend php artisan route:list
docker compose stop backend db_content          # berhentikan setelah selesai (hemat resource)
```
- Reset DB + seed ulang: `docker compose exec backend php artisan migrate:fresh --seed --force`.
- Port backend hanya diekspos internal; endpoint diuji dari dalam container (skrip di atas) atau lewat gateway `:8080` bila gateway+frontend juga dinyalakan.

## F. Sinkron konten & CI
- `npm run check:content` membandingkan unit/lesson seeder PHP ↔ fallback `api.js` (jumlah + urutan judul).
- CI `.github/workflows/ci.yml`: job `frontend-build`, `content-sync`, `php-lint` (loop `php -l`). Perubahan PHP apa pun akan terlindungi gerbang sintaks ini.

## G. Checklist commit & push
1. `npm --prefix frontend run build` sukses.
2. `npm run check:content` PASS.
3. Perubahan backend → smoke test 16 PASS di container.
4. `git status --short` hanya berisi perubahan yang disengaja (hapus noise seperti whitespace `.gitkeep`).
5. Commit pesan bentuk `feat|fix|chore: <inti perubahan>` lalu `git push origin main`; verifikasi `git status` bersih dan `main == origin/main`.

## H. Etika hemat token saat memakai dokumen ini
- Bacalah PROJECT_CONTEXT.md + bab playbook yang relevan, **bukan** file data besar (`content/courses.json`, salinannya). Gunakan grep anchor (`"slug"`, `"title"`, `"order_index"`) lalu edit JSON secara terarget; id runtime tidak disimpan di JSON (dibangun api.js dari basis id).
- Setelah menyelesaikan perubahan besar, perbarui PROJECT_CONTEXT.md (hitungan lesson/challenge, field store, endpoint baru) agar snapshot tetap akurat.
