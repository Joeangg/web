---
inclusion: auto
name: GOin Project Map
description: Peta ringkas proyek GOin untuk menghemat konteks — baca dokumen tertuju, bukan file besar.
---

# GOin — Peta Proyek (dibaca setiap sesi, dijaga ringkas)

1. Konteks lengkap & terkini: `docs/PROJECT_CONTEXT.md` (peta file, invarian, API, perintah verifikasi, jejak jebakan). Panduan resep per perubahan: `docs/DEVELOPMENT_PLAYBOOK.md` (bab A–H). Baca hanya bab yang relevan.
2. File BESAR yang tidak boleh dibaca utuh: `frontend/src/services/api.js`, dua seeder di `services/content-service/database/seeders/`. Gunakan grep anchor (`l14 = Lesson::updateOrCreate`, `DSA_FALLBACK_LESSONS`) + `read_file` ber-offset sempit.
3. Konten materi diduplikasi seeder PHP ↔ fallback `api.js`; setelah mengubah keduanya jalankan `npm run check:content` (wajib PASS sebelum push).
4. Server = sumber kebenaran XP saat online (`applyServerProgress`); offline memakai antrean `pendingCompletions` (replay saat event `online`). Jangan menambah jalur XP ganda.
5. Backend = satu service Laravel (`services/content-service`); tanpa Node/Redis/db_progress. Cache & session driver `file`.
6. Verifikasi cepat: `npm --prefix frontend run build`; backend via Docker + `scripts/verify_api.php` (16 PASS). Aturan lengkap ada di PROJECT_CONTEXT §Perintah verifikasi.
7. Konvensi UI: `.glass-card`, `.text-gradient`, `.btn-tactile`, tombol `TactileButton`/`Pressable`; offset posisi memakai margin (bukan class translate) karena framer-motion menimpa transform.
8. Setelah perubahan besar, perbarui `docs/PROJECT_CONTEXT.md` agar snapshot tetap akurat; commit pesan `feat|fix|chore: ...` dan pastikan `main == origin/main` sebelum menutup sesi.
