# Progress & Gamification Service (Node.js)

Layanan backend kedua untuk mencatat **XP**, **streak harian**, **hearts**, progres *lesson* (`db_progress`), dan *leaderboard* mingguan (`Redis`).

## Menjalankan Secara Lokal
```bash
cp .env.example .env
npm install
npm run dev
```

## Endpoint Utama
- `GET /health`
- `GET /api/v1/progress/me`
- `POST /api/v1/progress/lessons/{lessonId}/complete`
- `GET /api/v1/leaderboard`
