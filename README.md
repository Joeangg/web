# Platform Belajar Coding (Duolingo x W3Schools)

Platform belajar coding interaktif dengan arsitektur **microservices** yang menggabungkan pendekatan *gamified skill tree* ala Duolingo dan materi ringkas + contoh kode ala W3Schools.

## Kurikulum
Materi saat ini: **Java Fundamental & OOP** — struktur program, tipe data, percabangan, perulangan & array, method, class/object/constructor, encapsulation, inheritance & polymorphism, abstraction & interface, String & Scanner, StringBuilder, ArrayList & HashMap, exception handling, serta lambda & Stream API.

## Arsitektur Layanan
- `frontend/` — Frontend SPA (React.js + Tailwind CSS + Framer Motion + GSAP/Lenis)
- `services/content-service/` — Content & Auth Service (Laravel + MySQL `db_content`)
- `services/gamification-service/` — Progress & Gamification Service (Node.js/FastAPI + MySQL `db_progress` & Redis)
- `gateway/` — API Gateway (Nginx / Traefik)
- `docs/` — Dokumentasi blueprint arsitektur & model data

## Dokumentasi
Lihat [docs/blueprint.md](docs/blueprint.md) untuk rancangan arsitektur, skema database, dan kontrak API.
