# Platform Belajar Coding (Duolingo x W3Schools)

Platform belajar coding interaktif dengan **satu backend utama (Laravel)** dan frontend SPA React yang menggabungkan pendekatan *gamified skill tree* ala Duolingo dan materi ringkas + contoh kode ala W3Schools.

## Arsitektur Layanan
- `frontend/` — Frontend SPA (React.js + Tailwind CSS + Framer Motion + canvas-confetti)
- `services/content-service/` — **Backend utama (Laravel + MySQL)**: auth (Sanctum), konten materi, progress XP/streak/hearts, dan leaderboard — semuanya di satu database `db_content`
- `gateway/` — API Gateway (Nginx) yang cukup mem-proxy `/api/v1` ke satu service backend

> Service gamifikasi Node.js terpisah, database `db_progress`, dan Redis sudah dihapus; logikanya berpindah ke `app/Services/GamificationService.php` dan tabel `user_stats` + `lesson_completions` pada `db_content`.

## Kurikulum
Materi saat ini: **Java Fundamental & OOP** — struktur program, tipe data, percabangan (if/else dan switch), break/continue, perulangan & array, method, class/object/constructor, encapsulation, inheritance & polymorphism, abstraction & interface, String & Scanner, StringBuilder, Math & casting/wrapper, ArrayList & HashMap & HashSet, exception handling, serta lambda & Stream API.

## Mode Utama: Lokal Dulu
Frontend dirancang *local-first*: `frontend/src/services/api.js` memuat data fallback lengkap (unit, lesson, challenge) dan Zustand menyimpan XP/streak/hearts di localStorage, sehingga alur belajar bisa dijalankan **tanpa service maupun database**. Endpoint Laravel (`/progress`, `/leaderboard`, dsb.) tinggal disambungkan satu per satu — panggilan API yang gagal otomatis jatuh ke data lokal.

## Menjalankan
- Frontend saja (mode lokal utama): `npm install && npm run dev` di folder `frontend/`
- Lengkap dengan backend: `docker compose up --build` (frontend + backend Laravel + MySQL + gateway Nginx)
