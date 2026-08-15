<img width="1710" height="956" alt="Screenshot 2026-08-15 at 07 21 34" src="https://github.com/user-attachments/assets/557f8634-1e54-49d8-986e-c606dfad0ac6" />

# Brielle - Quality Workspace Platform

Brielle is a quality workspace for managing bug reports, projects, resolution progress, and team communication in one workflow. The application provides dedicated workspaces for Admins, Developers, and Clients while keeping their data connected.

## Features

- Public landing page with light and dark modes.
- Authentication, registration, profiles, and password resets via WhatsApp OTP.
- Role-based dashboards for Admins, Developers, and Clients.
- User, project, and bug report management.
- Developer board for tracking ticket progress.
- Attachments and activity details on reports.
- Notifications and a customer support workspace.
- Guided interface tours for new users.
- Responsive layouts for desktop and mobile devices.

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
- Headless UI and Radix UI
- Lucide React

## Requirements

Make sure your system has the following tools installed:

- PHP 8.2 or newer with the PostgreSQL extension
- Composer 2
- Node.js 20 or newer
- npm
- PostgreSQL

Docker and Docker Compose can be used as an alternative for PHP and PostgreSQL.

## Local Installation

1. Clone the repository and enter the project directory.

```bash
git clone <repository-url> brielle
cd brielle
```

2. Install the backend and frontend dependencies.

```bash
composer install
npm install
```

3. Create the environment file.

```bash
cp .env.example .env
php artisan key:generate
```

4. Create a PostgreSQL database, then update the following settings in `.env`.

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

5. Run the migrations and seeders.

```bash
php artisan migrate --seed
```

6. Create the storage symbolic link.

```bash
php artisan storage:link
```

7. Start the development environment.

```bash
composer run dev
```

This command runs Laravel, the queue worker, and Vite concurrently. Open the application at `http://127.0.0.1:8000`.

## Running Services Separately

Use this approach when you want to run each process in a separate terminal.

```bash
php artisan serve
php artisan queue:listen --tries=1
npm run dev
```

If ports `8000` or `5173` are already in use, specify different ports:

```bash
php artisan serve --port=8001
npm run dev -- --port 5174
```

Update `APP_URL` when changing the Laravel port.

## Docker

Docker Compose provides Laravel, Composer, and PostgreSQL services.

1. Copy and configure the environment file.

```bash
cp .env.example .env
```

Use the following database settings to connect Laravel to the PostgreSQL container:

```env
DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=laravel
DB_USERNAME=laravel
DB_PASSWORD=secret
```

2. Install PHP dependencies through the Composer container.

```bash
docker compose run --rm composer install
```

3. Start the containers and prepare the application.

```bash
docker compose up -d app db
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
docker compose exec app php artisan storage:link
```

4. Install frontend dependencies and run Vite on the host machine.

```bash
npm install
npm run dev
```

The Docker application is available at `http://127.0.0.1:8000`.

Stop the containers with:

```bash
docker compose down
```

Add the `-v` flag only when you also want to remove the database volume:

```bash
docker compose down -v
```

## Development Accounts

The seeders create several accounts for local development. All accounts below use `password` as their password.

| Role | Email |
| --- | --- |
| Admin | `admin@example.com` |
| Developer | `dev@example.com` |
| Client | `client@example.com` |

These accounts are intended for local environments only. Change or remove the credentials before deployment.

## WhatsApp Integration

Password resets and customer support can use Wablas. Add the following configuration to `.env` when the integration is required:

```env
WABLAS_API_KEY=
WABLAS_SECRET_KEY=
WABLAS_DOMAIN=sby.wablas.com
WABLAS_CS_NUMBER=
```

Features that send WhatsApp messages will not work without valid Wablas credentials.

## Development Commands

| Command | Purpose |
| --- | --- |
| `composer run dev` | Run Laravel, the queue worker, and Vite |
| `composer test` | Run all backend tests |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production frontend bundle |
| `npm run build:ssr` | Create the browser and SSR bundles |
| `npm run types` | Check TypeScript without emitting files |
| `npm run format` | Format files in the `resources` directory |
| `npm run format:check` | Check formatting without modifying files |
| `npm run lint` | Run ESLint and apply fixes |
| `vendor/bin/pint` | Format PHP code |

## Testing

Run all backend tests:

```bash
composer test
```

Run the frontend quality checks:

```bash
npm run types
npm run format:check
npm run build
```

## Project Structure

```text
app/
├── Http/Controllers/       Controllers grouped by feature and role
├── Http/Middleware/        Authentication, role, and appearance middleware
├── Models/                 Eloquent models
└── Enums/                  Application domain enums

database/
├── migrations/             Database schema
├── factories/              Test data factories
└── seeders/                Local development data

resources/
├── css/app.css             Design tokens and global styles
├── js/components/          Reusable React components
├── js/layouts/             Authentication and application layouts
├── js/pages/               Inertia pages
└── views/app.blade.php     Inertia root document

routes/
├── web.php                 Public and workspace routes
└── auth.php                Authentication action routes

tests/
├── Feature/                Integration and route tests
└── Unit/                   Unit tests
```

## Production

Before deployment, run:

```bash
composer install --no-dev --optimize-autoloader
npm ci
npm run build
php artisan migrate --force
php artisan optimize
```

Set `APP_ENV=production` and `APP_DEBUG=false`, run the queue worker as a managed service, and configure the web server to use the `public` directory as its document root.

## License

This project is licensed under the MIT License.
