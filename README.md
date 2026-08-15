# Brielle

Brielle adalah quality workspace untuk mengelola laporan bug, project, progres penyelesaian, dan komunikasi tim dalam satu alur kerja. Aplikasi menyediakan workspace berbeda untuk Admin, Developer, dan Client dengan data yang tetap terhubung.

## Fitur

- Landing page publik dengan light dan dark mode.
- Autentikasi, registrasi, profil, dan reset password melalui OTP WhatsApp.
- Dashboard berdasarkan role: Admin, Developer, dan Client.
- Manajemen user, project, dan laporan bug.
- Developer board untuk memantau progres tiket.
- Attachment dan detail aktivitas pada laporan.
- Notifikasi dan customer support workspace.
- Tur antarmuka untuk membantu pengguna baru.
- Tampilan responsif untuk desktop dan mobile.

## Tech Stack

### Backend

- PHP 8.2+
- Laravel 12
- Inertia.js 2
- PostgreSQL 15
- Pest 3

### Frontend

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- Recharts
- Headless UI dan Radix UI
- Lucide React

## Persyaratan

Pastikan perangkat sudah memiliki:

- PHP 8.2 atau lebih baru beserta ekstensi PostgreSQL
- Composer 2
- Node.js 20 atau lebih baru
- npm
- PostgreSQL

Docker dan Docker Compose dapat digunakan sebagai alternatif untuk PHP dan PostgreSQL.

## Instalasi Lokal

1. Clone repository dan masuk ke direktori project.

```bash
git clone <repository-url> brielle
cd brielle
```

2. Pasang dependency backend dan frontend.

```bash
composer install
npm install
```

3. Buat file environment.

```bash
cp .env.example .env
php artisan key:generate
```

4. Buat database PostgreSQL, kemudian sesuaikan konfigurasi berikut di `.env`.

```env
APP_NAME=Brielle
APP_URL=http://127.0.0.1:8000

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=management_bug
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

5. Jalankan migrasi dan seeder.

```bash
php artisan migrate --seed
```

6. Buat symbolic link untuk file storage.

```bash
php artisan storage:link
```

7. Jalankan development server.

```bash
composer run dev
```

Perintah tersebut menjalankan Laravel, queue worker, dan Vite secara bersamaan. Aplikasi dapat dibuka melalui `http://127.0.0.1:8000`.

## Menjalankan Secara Terpisah

Gunakan cara ini jika ingin menjalankan setiap proses pada terminal berbeda.

```bash
php artisan serve
php artisan queue:listen --tries=1
npm run dev
```

Jika port `8000` atau `5173` sudah digunakan, tentukan port lain:

```bash
php artisan serve --port=8001
npm run dev -- --port 5174
```

Sesuaikan `APP_URL` jika port Laravel diubah.

## Docker

Docker Compose menyediakan service Laravel, Composer, dan PostgreSQL.

1. Salin dan sesuaikan environment.

```bash
cp .env.example .env
```

Gunakan konfigurasi database berikut agar Laravel terhubung ke container PostgreSQL:

```env
DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=laravel
DB_USERNAME=laravel
DB_PASSWORD=secret
```

2. Pasang dependency PHP melalui container Composer.

```bash
docker compose run --rm composer install
```

3. Jalankan container dan siapkan aplikasi.

```bash
docker compose up -d app db
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
docker compose exec app php artisan storage:link
```

4. Pasang dependency frontend dan jalankan Vite dari host.

```bash
npm install
npm run dev
```

Aplikasi Docker tersedia melalui `http://127.0.0.1:8000`.

Untuk menghentikan container:

```bash
docker compose down
```

Tambahkan flag `-v` hanya jika volume database juga ingin dihapus:

```bash
docker compose down -v
```

## Akun Development

Seeder membuat beberapa akun untuk pengembangan. Semua akun berikut menggunakan password `password`.

| Role | Email |
| --- | --- |
| Admin | `admin@example.com` |
| Developer | `dev@example.com` |
| Client | `client@example.com` |

Akun ini hanya untuk environment lokal. Ganti atau hapus kredensial tersebut sebelum deployment.

## Integrasi WhatsApp

Reset password dan customer support dapat menggunakan Wablas. Tambahkan konfigurasi berikut ke `.env` jika integrasi diperlukan:

```env
WABLAS_API_KEY=
WABLAS_SECRET_KEY=
WABLAS_DOMAIN=sby.wablas.com
WABLAS_CS_NUMBER=
```

Tanpa kredensial Wablas, fitur yang mengirim pesan WhatsApp tidak dapat digunakan.

## Perintah Development

| Perintah | Kegunaan |
| --- | --- |
| `composer run dev` | Menjalankan Laravel, queue worker, dan Vite |
| `composer test` | Menjalankan seluruh test backend |
| `npm run dev` | Menjalankan Vite development server |
| `npm run build` | Membuat production frontend bundle |
| `npm run build:ssr` | Membuat bundle browser dan SSR |
| `npm run types` | Memeriksa TypeScript tanpa menghasilkan file |
| `npm run format` | Memformat file dalam direktori `resources` |
| `npm run format:check` | Memeriksa format tanpa mengubah file |
| `npm run lint` | Menjalankan ESLint dan menerapkan perbaikan |
| `vendor/bin/pint` | Memformat kode PHP |

## Testing

Jalankan seluruh test backend:

```bash
composer test
```

Jalankan pemeriksaan frontend:

```bash
npm run types
npm run format:check
npm run build
```

## Struktur Project

```text
app/
├── Http/Controllers/       Controller per fitur dan role
├── Http/Middleware/        Middleware autentikasi, role, dan appearance
├── Models/                 Model Eloquent
└── Enums/                  Enum domain aplikasi

database/
├── migrations/             Skema database
├── factories/              Factory untuk testing
└── seeders/                Data development

resources/
├── css/app.css             Design tokens dan global styles
├── js/components/          Komponen React reusable
├── js/layouts/             Layout autentikasi dan aplikasi
├── js/pages/               Inertia pages
└── views/app.blade.php     Root document Inertia

routes/
├── web.php                 Route publik dan workspace
└── auth.php                Route proses autentikasi

tests/
├── Feature/                Integration dan route tests
└── Unit/                   Unit tests
```

## Production

Sebelum deployment:

```bash
composer install --no-dev --optimize-autoloader
npm ci
npm run build
php artisan migrate --force
php artisan optimize
```

Pastikan `APP_ENV=production`, `APP_DEBUG=false`, queue worker berjalan sebagai service, dan web server diarahkan ke direktori `public`.

## License

Project ini menggunakan lisensi MIT.
