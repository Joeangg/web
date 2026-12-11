# Content & Auth Service (Laravel)

Layanan backend untuk mengelola autentikasi pengguna (`Sanctum`) serta struktur materi (`courses`, `units`, `lessons`, `challenges`) pada database `db_content`.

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
