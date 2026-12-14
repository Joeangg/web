# Platform Belajar Coding (Duolingo x W3Schools)

Platform belajar coding interaktif dengan **satu backend utama (Laravel)** dan frontend SPA React yang menggabungkan pendekatan *gamified skill tree* ala Duolingo dan materi ringkas + contoh kode ala W3Schools.

## Arsitektur Layanan
- `frontend/` — Frontend SPA (React.js + Tailwind CSS + Framer Motion + canvas-confetti)
- `services/content-service/` — **Backend utama (Laravel + MySQL)**: auth (Sanctum), konten materi, progress XP/streak/hearts, dan leaderboard — semuanya di satu database `db_content`
- `gateway/` — API Gateway (Nginx) yang cukup mem-proxy `/api/v1` ke satu service backend

> Service gamifikasi Node.js terpisah, database `db_progress`, dan Redis sudah dihapus; logikanya berpindah ke `app/Services/GamificationService.php` dan tabel `user_stats` + `lesson_completions` pada `db_content`.

## Kurikulum
Materi berbentuk **daftar pilihan (course picker)** di halaman awal. Materi yang tersedia:

- **Java lengkap (38 lesson / 5 unit)** — Unit 1 Fundamental (sintaks & identifier, variabel & tipe data, konstanta & scope, operator aritmetika & logika, if/else, switch, while & do-while, for & nested loop, break/continue, array 1D & multidimensi, method, overloading & rekursi), Unit 2 String/Scanner/Math-casting-wrapper, Unit 3 OOP penuh (class/object/constructor, instance vs static, access modifier, encapsulation, this & constructor overloading, inheritance & super, polymorphism & overriding, overloading vs overriding, object casting & instanceof, abstract class, interface, enum), Unit 4 Collections & Exception (ArrayList, HashMap, HashSet & Iterator, try-catch-finally, throw/throws & custom exception), Unit 5 Java Modern (lambda & Stream API).
- **Algoritma & Struktur Data (21 lesson / 5 unit)** — Unit 1 Kompleksitas & Analisis (apa itu algoritma, Big-O, best/average/worst case & space complexity), Unit 2 Searching & Sorting (linear & binary search, bubble, selection, insertion, merge & quick sort), Unit 3 Struktur Data Linear (array dinamis, stack, queue, linked list, doubly linked list & deque), Unit 4 Hashing/Tree/Heap (hash table & collision, binary tree & traversal, BST, heap & priority queue), Unit 5 Graph & Strategi Desain (graph + BFS, DFS, rekursi & divide and conquer, greedy vs dynamic programming).

Menambah materi baru cukup lewat: seeder course baru di Laravel (`slug` unik, unit/lesson/challenge seperti biasa) atau entry `FALLBACK_COURSES` + `FALLBACK_COURSE_DATA` di `frontend/src/services/api.js` untuk mode lokal.

## Mode Utama: Lokal Dulu
Frontend dirancang *local-first*: `frontend/src/services/api.js` memuat data fallback lengkap (unit, lesson, challenge) dan Zustand menyimpan XP/streak/hearts di localStorage, sehingga alur belajar bisa dijalankan **tanpa service maupun database**. Endpoint Laravel (`/progress`, `/leaderboard`, dsb.) tinggal disambungkan satu per satu — panggilan API yang gagal otomatis jatuh ke data lokal.

## Menjalankan
- Frontend saja (mode lokal utama): `npm install && npm run dev` di folder `frontend/`
- Lengkap dengan backend: `docker compose up --build` (frontend + backend Laravel + MySQL + gateway Nginx)
