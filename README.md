# To-Do Board Application (Full Stack)

This project is a full-stack To-Do web application developed as part of a **Technical Assessment for Full Stack Developer**.  
The application allows users to securely manage tasks by creating boards and adding to-dos within them.

The main focus of this project is **clean architecture, secure authentication, and user-specific data access**.

---

## 🚀 Features

### 🔐 Authentication
- User registration with **email and password**
- **JWT-based authentication**
- **Email verification required** before login
- Secure login & logout flow
- Protected routes (unauthorized users cannot access data)

### 📋 Boards
- Create boards
- View all boards created by the logged-in user
- Delete boards
- Each board belongs only to its creator

### ✅ Todos
- Create todos inside a board
- Update todo status (completed / pending)
- Delete todos
- Filter todos by:
  - Completed
  - Pending
- Search todos by title

### 🔒 Security & Data Isolation
- Users can **only see, update, or delete their own boards and todos**
- Backend validates user ownership on every operation

---

## 🛠 Technology Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS
- React Hot Toast (for user feedback)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (JSON Web Token)
- bcrypt (password hashing)

---

## 📧 Email Verification (Manual Setup)

- During registration, the backend generates an **email verification token**
- A verification link is created and logged (for assessment purpose)
- User must verify email before logging in
- Login is blocked until email verification is completed

> For this assessment, email sending is simulated by logging the verification link instead of using a mail service.

---

