# Arsitektur GOin

Platform belajar coding interaktif dengan **satu backend Laravel** dan SPA React yang *local-first*.

## Layanan

| Bagian | Teknologi | Tanggung jawab |
| --- | --- | --- |
| `frontend/` | React 18, Vite, Tailwind v4, Framer Motion, Zustand (persist), Prism.js, canvas-confetti | Seluruh UI: pemilih materi, skill tree, pembaca lesson, arena kuis, auth, leaderboard, profil |
| `services/content-service/` | Laravel 11, Sanctum, MySQL (`db_content`) | Auth, konten materi, progress XP/streak/hearts, leaderboard |
| `gateway/` | Nginx | Proxy tunggal `/api/v1` ke backend dan `/` ke frontend SPA |
| `docker-compose.yml` | Docker Compose | Gateway + frontend + backend + satu MySQL (`db_content`) |

Tidak ada lagi service Node/FastAPI, database `db_progress`, maupun Redis: logika gamifikasi hidup di `app/Services/GamificationService.php`.

## Model data (`db_content`)

- `users` — akun Sanctum (endpoint progres juga menyediakan fallback user tamu).
- `user_stats` — total_xp, current_streak, longest_streak, hearts, last_activity_date (satu baris per user).
- `lesson_completions` — best_score, correct_count, earned_xp, unique (user_id, lesson_id).
- `courses` → `units` → `lessons` → `challenges` — dua kursus: `java-fundamental` (5 unit / 38 lesson) dan `algoritma-struktur-data` (5 unit / 21 lesson).

## Kontrak API (`/api/v1`)

- `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`
- `GET /courses`, `GET /courses/{slug}/tree`, `GET /lessons/{id}`
- `GET /progress/me` (throttle 120/menit)
- `POST /progress/lessons/{lessonId}/complete` (throttle 60/menit) — body: `score`, `combo_bonus (0..5)`, `correct_count`, `hearts`
- `GET /leaderboard`

Aturan keamanan XP: `base_xp` dari klien diabaikan (basis dibaca dari `lessons.xp_reward`), combo diklem maksimum 5, dan penyelesaian ulang lesson memberi `awarded_xp = 0` agar XP tidak berlipat.

## Strategi offline-first frontend

1. `api.js` memuat data fallback lengkap dua kursus (`FALLBACK_*` dan `DSA_FALLBACK_*`) dan semua fetch bersifat best-effort.
2. Zustand persist menyimpan XP/streak/hearts/lesson selesai + `pendingCompletions` (antrean submit yang gagal).
3. Saat submit lesson: respons server menjadi sumber kebenaran (`applyServerProgress`); saat offline, XP dicatat lokal dan submit masuk antrean.
4. Antrean di-replay saat aplikasi dibuka atau event `online` bermuara; ringkasan server terakhir menggantikan total lokal sehingga tidak ada XP ganda.
5. Hearts regenerasi +1 setiap 10 menit sampai penuh, dihitung dari `heartsUpdatedAt` di store.

## Pengujian & gerbang kualitas

- `scripts/verify_api.php` — smoke test endpoint (dijalankan di dalam container backend) termasuk anti-manipulasi XP dan anti XP dobel.
- `scripts/check_content_sync.mjs` (`npm run check:content`) — memastikan seeder PHP dan fallback `api.js` memiliki unit/lesson identik per kursus.
- `.github/workflows/ci.yml` — build frontend, gerbang sinkron konten, dan lint sintaks seluruh PHP backend pada setiap push/PR.

## Menambah materi baru

1. Buat seeder baru (`{Nama}CourseSeeder.php`) dengan slug unik, unit, lesson, dan challenge; daftarkan di `DatabaseSeeder`.
2. Tambahkan `FALLBACK_COURSES` entry dan konstanta `{NAMA}_FALLBACK_TREE`/`{NAMA}_FALLBACK_LESSONS` pada `frontend/src/services/api.js`, lalu daftarkan di `FALLBACK_COURSE_DATA`.
3. Jalankan `npm run check:content` untuk memastikan keduanya sinkron sebelum commit.
