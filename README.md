# Smart Storage Locker Management System

A full-stack web application for managing smart storage lockers with user authentication, role-based access control, and reservation management.

## 🚀 Features

### Backend (Django REST Framework)
- **JWT Authentication** with refresh token support
- **Role-based Access Control** (Admin vs User)
- **RESTful API** with proper serializers and viewsets
- **Database Models**: User, Locker, Reservation
- **Comprehensive Validation** and error handling
- **Admin Panel** for system management

### Frontend (React + TypeScript)
- **Modern React 18** with TypeScript
- **Responsive Design** using Tailwind CSS
- **JWT Token Management** with automatic refresh
- **Role-based UI** with different views for admins and users
- **Real-time Status Updates** for lockers and reservations
- **Date/Time Picker** for reservation scheduling

## 🛠️ Technology Stack

### Backend
- **Django 4.2.7** - Web framework
- **Django REST Framework 3.14.0** - API framework
- **Django REST Framework SimpleJWT** - JWT authentication
- **PostgreSQL** - Database
- **Python Decouple** - Environment management

### Frontend
- **React 18.3.1** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client
- **React Router DOM** - Routing
- **Lucide React** - Icons
- **date-fns** - Date utilities

## 📋 Prerequisites

- **Python 3.8+** with pip
- **Node.js 18+** with npm
- **PostgreSQL** database

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd smart-locker-management
```

### 2. Backend Setup (Django)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Environment setup
cp .env.example .env
# Edit .env file with your database credentials and secret key

# Database migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Run development server
python manage.py runserver
```

Backend will be available at `http://localhost:8000/`

### 3. Frontend Setup (React)

```bash
# Navigate to root directory (frontend)
cd ../

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at `http://localhost:5173/`

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/auth/register/     - Register new user
POST /api/auth/login/        - Login user
POST /api/auth/refresh/      - Refresh JWT token
GET  /api/auth/profile/      - Get user profile
```

### Locker Endpoints
```
GET    /api/lockers/         - List all lockers
POST   /api/lockers/         - Create locker (Admin only)
GET    /api/lockers/{id}/    - Get locker details
PUT    /api/lockers/{id}/    - Update locker (Admin only)
DELETE /api/lockers/{id}/    - Delete locker (Admin only)
```

### Reservation Endpoints
```
GET /api/reservations/              - List reservations
POST /api/reservations/             - Create reservation
GET /api/reservations/{id}/         - Get reservation details
PUT /api/reservations/{id}/release/ - Release reservation
POST /api/reservations/expire_reservations/ - Expire past reservations (Admin)
```

## 🗄️ Database Models

### User Model
```python
- id (UUID, Primary Key)
- username (String, Unique)
- email (String, Unique)
- name (String)
- role (String: 'user' | 'admin')
- created_at (DateTime)
- updated_at (DateTime)
```

### Locker Model
```python
- id (UUID, Primary Key)
- locker_number (String, Unique)
- location (String)
- status (String: 'available' | 'reserved' | 'maintenance')
- created_at (DateTime)
- updated_at (DateTime)
```

### Reservation Model
```python
- id (UUID, Primary Key)
- user (ForeignKey to User)
- locker (ForeignKey to Locker)
- reserved_until (DateTime)
- status (String: 'active' | 'released' | 'expired')
- created_at (DateTime)
- updated_at (DateTime)
```

## 👥 User Roles

### Regular User
- View available lockers
- Create reservations
- View and manage own reservations
- Release own reservations

### Admin User
- All user permissions
- Create, update, delete lockers
- View all reservations
- Manage system settings
- Access admin panel

## 🔐 Authentication Flow

1. **Registration/Login**: User provides credentials
2. **JWT Token**: Server returns access and refresh tokens
3. **Token Storage**: Frontend stores tokens securely
4. **API Requests**: Include Bearer token in Authorization header
5. **Token Refresh**: Automatic refresh when access token expires

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Clean Interface**: Modern, professional design
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time validation feedback
- **Status Indicators**: Visual status for lockers and reservations

## 🧪 Demo Accounts

After running migrations, you can create these demo accounts:

**Admin User:**
- Email: `admin@smartlocker.com`
- Password: `admin123`

**Regular User:**
- Email: `user@smartlocker.com`
- Password: `user123`

## 📁 Project Structure

```
smart-locker-management/
├── backend/                 # Django backend
│   ├── smartlocker/        # Main Django project
│   ├── accounts/           # User authentication app
│   ├── lockers/            # Locker management app
│   ├── reservations/       # Reservation management app
│   ├── requirements.txt    # Python dependencies
│   └── manage.py          # Django management script
├── src/                    # React frontend source
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── context/           # React context providers
│   ├── services/          # API services
│   └── types/             # TypeScript type definitions
├── public/                # Static assets
├── package.json           # Node.js dependencies
└── README.md             # This file
```

## 🔧 Environment Variables

### Backend (.env)
```env
SECRET_KEY=your-django-secret-key
DEBUG=True
DB_NAME=smartlocker_db
DB_USER=mysql
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432
```

## 🚀 Deployment

### Backend Deployment
1. Set `DEBUG=False` in production
2. Configure production database
3. Set up static file serving
4. Configure CORS for frontend domain
5. Use environment variables for sensitive data

### Frontend Deployment
1. Build production bundle: `npm run build`
2. Deploy `dist/` folder to static hosting
3. Configure API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request



## 🐛 Troubleshooting

### Common Issues

**Backend Issues:**
- **Database Connection**: Ensure PostgreSQL is running and credentials are correct
- **Migration Errors**: Delete migration files and run `makemigrations` again
- **CORS Errors**: Check CORS_ALLOWED_ORIGINS in settings.py

**Frontend Issues:**
- **API Connection**: Verify backend is running on correct port
- **Build Errors**: Clear node_modules and reinstall dependencies
- **Authentication Issues**: Check token storage and API endpoints

### Getting Help

1. Check the console for error messages
2. Verify all environment variables are set
3. Ensure all dependencies are installed
4. Check that both backend and frontend servers are running



---

**Built with ❤️ using Django REST Framework and React**