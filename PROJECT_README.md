# HU LoungeLink - Smart Student Lounge Management System

## Project Overview
HU LoungeLink is a modern web-based management system designed to digitalize and optimize the student lounge experience at Haramaya University. The system allows students to check lounge availability, book spaces, and view menus or events, while staff and administrators can manage operations, receive feedback, and monitor lounge activities.

## Team Members
- Nuredin Abdella (Computer Science)
- Abdulaziz Abdulmenan (Software Engineering)

## System Architecture
The system follows a client-server architecture with:
- **Frontend**: React.js with React Router
- **Backend**: Laravel PHP Framework
- **Database**: MySQL
- **API**: RESTful API

## Project Structure
```
.
├── backend/
│   └── lounge-link-api/          # Laravel Backend
│       ├── app/                   # Application code
│       │   ├── Http/              # Controllers, Middleware, Requests
│       │   ├── Models/            # Eloquent Models
│       │   └── ...
│       ├── database/              # Migrations, Seeds
│       ├── routes/                # API and Web routes
│       └── ...
├── frontend/
│   └── lounge-link-frontend/      # React Frontend
│       ├── public/                # Static assets
│       ├── src/                   # React components and services
│       │   ├── components/        # Reusable components
│       │   ├── pages/             # Page components
│       │   ├── services/          # API services
│       │   └── ...
│       └── ...
└── README.md
```

## Key Features
- Multi-user roles: Student, Lounge Manager, and Administrator
- Real-time lounge availability and booking
- Event and menu management
- Feedback and maintenance request submission
- Analytics dashboard for administrators

## Technologies Used
- **Frontend**: React.js, React Router, Axios
- **Backend**: Laravel, PHP 8.3
- **Database**: MySQL
- **UI Framework**: CSS3/HTML5 (with potential for Tailwind CSS or Bootstrap)
- **Development Tools**: Composer, npm, Git

## Database Schema
The system includes the following main entities:
- Users (Students, Managers, Admins)
- Lounges
- Bookings
- Feedback
- Maintenance Requests
- Events
- Menus

## API Endpoints
- `/api/users` - User management
- `/api/lounges` - Lounge management
- `/api/bookings` - Booking management
- `/api/feedback` - Feedback management
- `/api/maintenance-requests` - Maintenance request management
- `/api/events` - Event management
- `/api/menus` - Menu management

## Setup Instructions

### Backend (Laravel)
1. Navigate to `backend/lounge-link-api`
2. Run `composer install`
3. Copy `.env.example` to `.env` and configure database settings
4. Run `php artisan key:generate`
5. Run `php artisan migrate`
6. Start the server with `php artisan serve`

### Frontend (React)
1. Navigate to `frontend/lounge-link-frontend`
2. Run `npm install`
3. Start the development server with `npm start`

## Development Status
This project is currently in development. The basic structure for both frontend and backend has been set up with:
- Database migrations for all entities
- Eloquent models with relationships
- API controllers
- React components for all user roles
- Service layers for API communication

## Future Enhancements
- Implement authentication and authorization
- Add real-time features with WebSockets
- Implement file upload for lounge images
- Add notification system
- Create comprehensive dashboard analytics
- Implement unit and integration tests