# Test Technique - Biloki

## Description
Application de gestion de produits et clients avec gestion de stock réalisée avec Laravel + Inertia + React.

---

## Stack
- Laravel
- Inertia.js
- React
- Bootstrap / Tailwind
- MySQL

---

## Installation

```bash
git clone https://github.com/FenosoaR/biloki.git
cd biloki

composer install
npm install
npm run dev

cp .env.example .env
php artisan key:generate

php artisan migrate

php artisan serve