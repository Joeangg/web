# Backend Utama GOin (Laravel)

Satu-satunya service backend untuk platform GOin. Menangani:

- **Autentikasi** (`Sanctum`)
- **Konten materi** (`courses`, `units`, `lessons`, `challenges`)
- **Progress & gamification** — XP, streak harian, hearts, riwayat lesson selesai, dan leaderboard

Semua data disimpan di satu database utama (`db_content`) pada tabel `users`, `user_stats`, dan `lesson_completions`. Service Node.js/FastAPI, database `db_progress`, dan Redis yang sebelumnya terpisah sudah digabung ke sini dan tidak dipakai lagi.

## Menjalankan Secara Lokal
```bash
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8001
```

## Endpoint Utama
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout` (Bearer token)
- `GET /api/v1/auth/me` (Bearer token)
- `GET /api/v1/courses`
- `GET /api/v1/courses/{slug}/tree`
- `GET /api/v1/lessons/{id}`
- `GET /api/v1/progress/me`
- `POST /api/v1/progress/lessons/{lessonId}/complete` — body: `{ score, base_xp, combo_bonus, correct_count, hearts }`
- `GET /api/v1/leaderboard`

Endpoint progres bekerja dengan atau tanpa Bearer token: tanpa login ia memakai user pertama/user tamu, sehingga frontend mode lokal bisa menyambungkannya satu per satu tanpa setup auth lebih dulu.
