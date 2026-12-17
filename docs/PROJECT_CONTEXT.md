# PROJECT_CONTEXT — Snapshot GOin (ringkas, hemat token)

Dokumen ini adalah sumber kebenaran ringkas proyek. Baca ini (bukan file besar) sebelum bekerja.
Panduan langkah demi langkah ada di [DEVELOPMENT_PLAYBOOK.md](DEVELOPMENT_PLAYBOOK.md).

## Ringkasan produk
Platform belajar interaktif ala Duolingo × W3Schools, React SPA *local-first* + **satu backend Laravel**.
Kursus: `java-fundamental` (5 unit / 38 lesson / 81 challenge) dan `algoritma-struktur-data` (5 unit / 21 lesson / 45 challenge).

## Peta file penting (baca selektif, jangan utuh)

| Path | Isi / peran |
| --- | --- |
| `content/courses.json` | MASTER konten dua kursus (unit/lesson/challenge). Jangan edit salinannya |
| `frontend/src/content/courses.json` | Salinan master untuk fallback Vite (hasil `npm run content:build`) |
| `services/content-service/database/seeders/content/courses.json` | Salinan master untuk seeder backend |
| `scripts/generate-content.mjs` | Generator/gerbang konten: `content:build` menulis ulang salinan, `content:check` memverifikasi identik byte |
| `frontend/src/App.jsx` | Semua mode UI: COURSES, TREE, READER, QUIZ, AUTH, LEADERBOARD, PROFILE; flush antrean offline; timer hearts |
| `frontend/src/services/api.js` | KECIL. Klien fetch + auth token (`goin-auth-token`) + builder fallback dari JSON |
| `services/content-service/database/seeders/ContentCourseSeeder.php` | Seeder generik seluruh kursus dari salinan JSON |
| `frontend/src/store/useGameStore.js` | Zustand persist: totalXp, currentStreak, hearts(+heartsUpdatedAt), completedLessonIds, pendingCompletions; aksi setProgress/applyServerProgress/queueCompletion/regenHearts |
| `frontend/src/features/**` | course-picker, skill-tree, lesson-reader, quiz-arena, auth, leaderboard, profile |
| `frontend/src/components/**` | ui/Pressable (efek tekan), ui/TactileButton, code/CodeBlock (salin kode), motion wrappers |
| `services/content-service/app/Services/GamificationService.php` | XP/streak/leaderboard; aturan anti-manipulasi |
| `services/content-service/app/Http/Controllers/Api/V1/` | Auth, Course, Lesson, Progress controller |
| `services/content-service/routes/api.php` | Seluruh route `/api/v1` (progress memakai throttle) |
| `services/content-service/database/migrations/` | users, courses/units/lessons/challenges, user_stats, lesson_completions |
| `gateway/nginx.conf`, `docker-compose.yml` | Gateway proxy tunggal; layanan: gateway, frontend, backend, db_content |

## Kontrak API `/api/v1`
- Auth: `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`
- Konten: `GET /courses`, `GET /courses/{slug}/tree`, `GET /lessons/{id}`
- Progres: `GET /progress/me` (throttle 120/mnt), `POST /progress/lessons/{id}/complete` (throttle 60/mnt) body `{score, combo_bonus 0..5, correct_count, hearts}`, `GET /leaderboard`

Aturan XP wajib dijaga: `base_xp` klien diabaikan (pakai `lessons.xp_reward`), combo maksimum +5, bonus skor sempurna +5, submit ulang lesson memberi `awarded_xp = 0`.

## Invarian penting (jangan dilanggar)
1. Konten materi bersumber tunggal: `content/courses.json` (master). Salinan frontend/backend dihasilkan `npm run content:build` dan diverifikasi `npm run content:check` — jangan mengedit salinan secara manual.
2. Server = sumber kebenaran XP saat online: respons submit diterapkan via `applyServerProgress`; offline → `completeLessonLocal` + `pendingCompletions` (replay saat event `online`).
3. Hearts regenerasi +1 / 10 menit dari `heartsUpdatedAt`.
4. Cache/session backend wajib driver `file` (tidak ada tabel cache di DB).
5. CSS util bersama: `.glass-card`, `.text-gradient`, `.btn-tactile`, `.animate-blob` (index.css).
6. Tidak boleh ada service Node/Redis/db_progress (sudah digabung ke Laravel).

## Perintah verifikasi cepat
- Frontend build: `npm --prefix frontend run build`
- Konten: `npm run content:build` (regenerasi salinan) / `npm run content:check` (gerbang drift)
- Backend lokal (Docker): `docker compose up -d --build backend` (auto migrate+seed)
- Smoke test endpoint: `docker compose cp scripts/verify_api.php backend:/tmp/` lalu `docker compose exec backend php /tmp/verify_api.php` (16 PASS = hijau)
- Lint PHP: `docker compose exec backend sh -c 'for f in $(find app routes database -name "*.php"); do php -l "$f" >/dev/null || echo BAD:$f; done'`
- CI GitHub Actions menjalankan build + check:content + php-lint pada tiap push/PR.

## Jebakan yang sudah pernah terjadi (ringkas)
- Konten diedit langsung di seeder PHP/api.js → tertimpa generator; selalu edit `content/courses.json` lalu `content:build`.
- Kutip ganda mentah di dalam string PHP/JSON berpetik ganda → escape `\"` di JSON master.
- PowerShell menginterpolasi `$`/kutip pada `php -r`/`sh -c` → tulis skrip file (`scripts/*.php|mjs`) lalu jalankan.
- Exit code -1/output kosong dari terminal sering hanya noise stderr (peringatan git LF/CRLF, orphan compose) — ulangi perintah sebelum menyimpulkan gagal.
- Loop migrasi startup container bisa "retry storm" saat kode sedang diganti setengah jalan → gejala FK/acak; rebuild + reseed setelah file final.
- Menghapus `transform` class Tailwind saat elemen juga dianimasikan framer-motion (inline transform menimpanya) → pakai margin untuk offset zig-zag.
