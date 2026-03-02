# Student Login Page Web Application

A web-based authentication system for students with:
- Account creation (registration)
- Secure login/logout
- Password hashing using `bcryptjs`
- Credential storage in MySQL

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: MySQL

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template and fill values:
   ```bash
   cp .env.example .env
   ```
3. Create database/table:
   ```bash
   mysql -u root -p < schema.sql
   ```
4. Start server:
   ```bash
   npm start
   ```
5. Open:
   `http://localhost:3000`

## API Endpoints
- `POST /api/register` - Create account
- `POST /api/login` - Login
- `GET /api/me` - Current logged-in user
- `POST /api/logout` - Logout
