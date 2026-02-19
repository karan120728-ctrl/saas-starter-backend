1️⃣ Project Title & Description
# SaaS Starter Backend

A production-ready Node.js backend for SaaS applications with multi-tenant projects, user authentication, and admin roles.

2️⃣ Features
## Features
- User registration and login with JWT authentication
- Multi-tenant projects (each user has own projects)
- Admin role with full access to all projects and users
- Soft delete for projects
- Input validation and error handling
- Ready-to-use Postman collection

3️⃣ Installation Instructions
## Installation

1. Clone the repo
   git clone <your-repo-url>

2. Install dependencies
   npm install

3. Set environment variables in `.env`
   - See `.env.example`

4. Start the server
   npm run dev

4️⃣ Default Admin Account
## Default Admin
- Email: admin@test.com
- Password: admin123

5️⃣ API Endpoints
## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Projects
- GET /api/projects
- POST /api/projects
- GET /api/projects/:id
- PUT /api/projects/:id
- DELETE /api/projects/:id

### Admin
- GET /api/admin/users
- GET /api/admin/projects
- PUT /api/admin/projects/:id
- DELETE /api/admin/projects/:id

6️⃣ Notes
- Use Bearer token in Authorization header for all protected routes
- Projects support soft delete (can be restored manually)