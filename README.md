# Clinic Management System

A multi-clinic management SaaS web application built with **Laravel 13**, **Inertia.js v3**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Tech Stack

- **Backend:** PHP 8.3+, Laravel 13, Laravel Fortify, Laravel Sanctum, Laravel Wayfinder, Cloudinary PHP SDK, Intervention Image
- **Frontend:** React 19, TypeScript, Inertia.js v3 (`@inertiajs/react`), Tailwind CSS v4, Radix UI, TanStack Table, Formik + Yup, i18next (`react-i18next`), GSAP, Lucide Icons, Vite PWA
- **Tooling & Quality:** Pest 5, PHPStan / Larastan, Laravel Pint, ESLint, Prettier, TypeScript (`tsc`)

---

## Key Features

- **Clinics & Configuration:** Clinic onboarding and management, clinic types, specialties, phone numbers, and working hours
- **Appointments & Bookings:** Booking management and scheduling workflows
- **Patients & Visits:** Patient records, customizable patient fields/options, visit tracking, customizable visit fields/options, and visit medications
- **Medications Catalog:** Manage medications linked to clinical visits
- **Users & Access Control:** User management, roles, authentication via Laravel Fortify, passkeys (`@laravel/passkeys`), and two-factor/profile settings
- **Location & Platform Settings:** Countries, governorates, cities, and website settings
- **Internationalization & PWA:** Multi-language support with `i18next` and Progressive Web App support via `vite-plugin-pwa`

---

## Prerequisites

- PHP `^8.3` & Composer
- Node.js & npm
- SQLite (default in `.env.example`) or MySQL/PostgreSQL

---

## Getting Started

### Quick Setup

Run the built-in Composer setup script:

```bash
composer run setup
```

This installs PHP and Node dependencies, creates `.env` from `.env.example` if missing, generates the application key, runs database migrations, and builds frontend assets.

### Manual Setup

1. **Install dependencies:**
   ```bash
   composer install
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Update `.env` with your database, mail, and Cloudinary credentials if applicable.

3. **Run migrations:**
   ```bash
   php artisan migrate
   ```

4. **Start development servers:**
   ```bash
   composer run dev
   ```
   Or run Vite separately:
   ```bash
   npm run dev
   ```

---

## Available Scripts

### Composer Scripts

| Command | Description |
| --- | --- |
| `composer run setup` | Full project setup (deps, `.env`, key, migrations, build) |
| `composer run dev` | Start local development environment (`php artisan dev`) |
| `composer run lint` | Format PHP code with Laravel Pint |
| `composer run lint:check` | Check PHP code formatting with Pint |
| `composer run types:check` | Run static analysis with PHPStan / Larastan |
| `composer run test` | Clear config cache, run Pint check, PHPStan, and Pest tests |
| `composer run ci:check` | Run JS lint/format/type checks plus full backend test suite |

### NPM Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build production frontend assets |
| `npm run build:ssr` | Build client and SSR bundles |
| `npm run lint` | Fix ESLint issues |
| `npm run lint:check` | Check ESLint rules |
| `npm run format` | Format `resources/` with Prettier |
| `npm run format:check` | Check formatting in `resources/` |
| `npm run types:check` | Run TypeScript type checking (`tsc --noEmit`) |

---

## Project Structure

```text
app/
├── Http/Controllers/   # Domain controllers (Clinics, Bookings, Patients, Visits, Medications, etc.)
└── ...
resources/
├── css/                # Tailwind CSS v4 styles
└── js/
    ├── pages/          # Inertia React pages (home, booking, clinics, patients, visits, etc.)
    └── ...
routes/                 # Modular route files (web, api, booking, clinics, patients, visits, etc.)
tests/                  # Pest test suite
```

---

## License

This project is open-sourced under the [MIT license](https://opensource.org/licenses/MIT).
