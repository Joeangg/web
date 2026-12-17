# DEVELOPMENT_PLAYBOOK — resep perubahan GOin (hemat token)

Konteks proyek ada di [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md). Gunakan bab yang relevan saja.

## A. Menambah / mengubah lesson atau kursus
1. Ubah **dua sisi** sekaligus:
   - Seeder PHP (`services/content-service/database/seeders/{Java|Algorithm}CourseSeeder.php`)
   - Fallback JS (`frontend/src/services/api.js`) pada konstanta kursus terkait (`FALLBACK_*` / `DSA_FALLBACK_*`)
2. Aturan penulisan supaya tetap sinkron: setiap unit ditulis blok `Unit::updateOrCreate(...)` dan lesson blok `Lesson::updateOrCreate(...)` berurutan sesuai `order_index`; fallback JS memakai id lesson Java = 1..38, DSA = 101..121, unit 1..5 / 11..15.
3. Escape wajib di PHP: string `summary_md`/`code_example` berpetik ganda → semua `"` internal ditulis `\"`; `\n` tetap sebagai escape newline.
4. Tipe challenge yang didukung kuis: `MULTIPLE_CHOICE`, `FILL_BLANK`, `PREDICT_OUTPUT`, `ORDER_BLOCKS` (`correct_answer.sequence`), selain itu `correct_answer.value`.
5. Jalankan `npm run check:content` — wajib PASS sebelum commit.

## B. Menambah kursus baru (mis. materi ketiga)
1. Buat `services/content-service/database/seeders/{Nama}CourseSeeder.php` meniru `AlgorithmCourseSeeder.php` (slug unik, `Unit::where(course_id)->delete()` sebelum menulis ulang).
2. Daftarkan di `DatabaseSeeder.php`.
3. Di `api.js`: tambah konstanta `{NAMA}_FALLBACK_TREE` / `{NAMA}_FALLBACK_LESSONS`, entry `FALLBACK_COURSES`, dan kunci `FALLBACK_COURSE_DATA['{slug}']`.
4. Tambahkan seeder baru pada daftar `SEEDERS` di `scripts/check_content_sync.mjs` (isi slug, path php, nama konstanta tree/lessons).
5. `npm run check:content` → build → commit.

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
- Bacalah PROJECT_CONTEXT.md + bab playbook yang relevan, **bukan** file seeder/api.js secara utuh.
- Gunakan pencarian (`grep`) dengan anchor nama variabel (mis. `l14 = Lesson::updateOrCreate`) lalu `read_file` dengan `offset/limit` sempit.
- Setelah menyelesaikan perubahan besar, perbarui PROJECT_CONTEXT.md (hitungan lesson/challenge, field store, endpoint baru) agar snapshot tetap akurat.
