# EduBond - Alumni Management System

A comprehensive Alumni Management System built with Spring Boot backend and React frontend, designed to connect alumni and current students for networking and mentorship opportunities.

## Features

### Core Functionality
- **User Registration & Authentication** - Secure JWT-based authentication
- **Profile Management** - Comprehensive profiles for alumni and students
- **Search & Discovery** - Advanced search with filters
- **Connection Management** - Send, accept, reject connection requests
- **Messaging System** - Direct messaging between connected users
- **Admin Dashboard** - User management and verification
- **Responsive Design** - Mobile-friendly interface

### User Types
- **Students** - Current students seeking mentorship and networking
- **Alumni** - Graduates offering mentorship and professional guidance
- **Admin** - System administrators for user management

## Technology Stack

### Backend
- **Spring Boot 3.5.5** - Main framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **JWT** - Token-based authentication
- **BCrypt** - Password hashing
- **Lombok** - Code generation

### Frontend
- **React 19** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

### Database Setup
1. Create a MySQL database named `EduBond`
2. Update database credentials in `application.properties` if needed:
   - Username: `root`
   - Password: `raja1234`
   - URL: `jdbc:mysql://localhost:3306/EduBond`

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd edubondbackend
   ```

2. Install dependencies and run:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. The backend will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The frontend will start on `http://localhost:5173`

## Default Admin Account
- **Email:** admin@edubond.com
- **Password:** admin123

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login

### Users
- `GET /api/v1/users/profile` - Get current user profile
- `GET /api/v1/users/{id}` - Get user by ID
- `GET /api/v1/users/search` - Search users

### Profiles
- `PUT /api/v1/profiles/alumni` - Update alumni profile
- `PUT /api/v1/profiles/student` - Update student profile

### Connections
- `POST /api/v1/connections/send/{receiverId}` - Send connection request
- `PUT /api/v1/connections/accept/{connectionId}` - Accept request
- `PUT /api/v1/connections/reject/{connectionId}` - Reject request
- `GET /api/v1/connections/accepted` - Get accepted connections
- `GET /api/v1/connections/pending` - Get pending requests
- `GET /api/v1/connections/sent` - Get sent requests

### Messages
- `POST /api/v1/messages/send/{receiverId}` - Send message
- `GET /api/v1/messages/conversation/{userId}` - Get conversation

### Admin
- `GET /api/v1/admin/users` - Get all users (Admin only)
- `PUT /api/v1/admin/users/{userId}/verify` - Verify user (Admin only)

## Database Schema

### Users Table
- `id` - Primary key
- `email` - Unique email address
- `password_hash` - Encrypted password
- `first_name` - User's first name
- `last_name` - User's last name
- `user_type` - STUDENT, ALUMNUS, or ADMIN
- `profile_picture_url` - Profile image URL
- `is_verified` - Verification status
- `is_active` - Account status

### Alumni Profiles Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `graduation_year` - Year of graduation
- `industry` - Professional industry
- `location` - Current location
- `work_history` - JSON field for work experience
- `skills` - JSON field for skills
- `bio` - Personal biography
- `is_mentor` - Mentorship availability
- `contact_visibility` - Privacy setting

### Student Profiles Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `expected_graduation_year` - Expected graduation
- `academic_interests` - JSON field for interests
- `career_goals` - Career aspirations
- `skills` - JSON field for skills
- `bio` - Personal biography
- `is_mentee` - Seeking mentorship
- `contact_visibility` - Privacy setting

### Connections Table
- `id` - Primary key
- `sender_id` - Connection request sender
- `receiver_id` - Connection request receiver
- `status` - PENDING, ACCEPTED, or REJECTED
- `created_at` - Request timestamp

### Messages Table
- `id` - Primary key
- `sender_id` - Message sender
- `receiver_id` - Message receiver
- `content` - Message content
- `created_at` - Message timestamp

## Security Features
- JWT-based stateless authentication
- BCrypt password hashing (work factor 12)
- HTTPS enforcement
- CORS configuration
- Input validation
- SQL injection prevention
- XSS protection

## Usage Guide

### For Students
1. Register with student account type
2. Complete your profile with academic interests and career goals
3. Search for alumni in your field of interest
4. Send connection requests to potential mentors
5. Message connected alumni for guidance

### For Alumni
1. Register with alumni account type
2. Complete your profile with professional experience
3. Mark yourself as available for mentorship
4. Accept connection requests from students
5. Share your experience and provide guidance

### For Admins
1. Login with admin credentials
2. View and manage all users
3. Verify user accounts
4. Monitor system usage

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is licensed under the MIT License.

## Support
For support and questions, please contact the development team.