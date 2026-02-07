# Moodsip - Fullstack Integration

This project consists of a Laravel backend and a React (Vite) frontend.

## 🚀 Quick Start (Local Development)

### 1. Backend Setup (Laravel)
The backend is located in the `backend/` folder.

```bash
cd backend
composer install
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve
```
*The server will run at `http://localhost:8000`.*

### 2. Frontend Setup (React)
The frontend is located in the `moodsip/` folder.

```bash
cd moodsip
npm install
npm run dev
```
*The app will run at `http://localhost:5173`.*

## ⚙️ Environment Variables
- **Backend (`backend/.env`)**: Set `DB_CONNECTION=sqlite` (default) or configure your database.
- **Frontend (`moodsip/.env`)**: Points to `http://localhost:8000/api` for API calls.

## 🧠 Features
- **Neural Analysis**: A quiz-based system that maps user answers to specific moods.
- **Coffee & Book Suggestions**: Curated recommendations based on your current state.
- **User Dashboard**: Track your mood history and see previous suggestions.
