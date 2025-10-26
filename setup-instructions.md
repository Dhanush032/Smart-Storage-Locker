# Smart Storage Locker Management System Setup

This project contains a Django REST Framework backend and React frontend for managing smart storage lockers.

## Prerequisites

- Python 3.8+ with pip
- Node.js 18+ with npm
- MySQL database

## Backend Setup (Django)

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment setup:**
   - Copy `.env.example` to `.env`
   - Update database credentials and secret key

5. **Database setup:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser:**
   ```bash
   python manage.py createsuperuser
   ```

7. **Run server:**
   ```bash
   python manage.py runserver
   ```

Backend will be available at `http://localhost:8000/`

## Frontend Setup (React + Vite)

1. **Navigate to root directory (frontend):**
   ```bash
   cd ../
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

Frontend will be available at `http://localhost:5173/`

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register user
- `POST /api/auth/login/` - Login user
- `POST /api/auth/refresh/` - Refresh token

### Lockers
- `GET /api/lockers/` - List all lockers
- `POST /api/lockers/` - Create locker (Admin only)
- `GET /api/lockers/{id}/` - Get locker details
- `PUT /api/lockers/{id}/` - Update locker (Admin only)
- `DELETE /api/lockers/{id}/` - Delete locker (Admin only)

### Reservations
- `GET /api/reservations/` - List reservations
- `POST /api/reservations/` - Create reservation
- `GET /api/reservations/{id}/` - Get reservation details
- `PUT /api/reservations/{id}/release/` - Release reservation

## Features

- JWT Authentication with refresh tokens
- Role-based access control (Admin/User)
- Full CRUD operations for lockers (Admin only)
- Reservation system with date/time picker
- Responsive design with Tailwind CSS
- Real-time status updates

## Demo Accounts

After running migrations, you can create these users:

**Admin User:**
- Email: admin@smartlocker.com
- Password: admin123

**Regular User:**
- Email: user@smartlocker.com  
- Password: user123

## Technologies Used

**Backend:**
- Django 4.2.7
- Django REST Framework 3.14.0
- Django REST Framework SimpleJWT
- PostgreSQL
- Python Decouple

**Frontend:**
- React 18.3.1
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Lucide React (icons)
- date-fns