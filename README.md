# Frontend Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- Backend server running on `http://localhost:5000`

## Installation Steps

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will start on `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## Features

### Employee Features
- **Authentication**: Login and registration with role selection
- **Check-in/Check-out**: Track daily attendance
- **Leave Requests**: Submit and view leave request status
- **Task Management**: Create tasks, update status, and view assigned tasks

### Admin/HR Features
- **Employee Management**: View all employees
- **Attendance Tracking**: Monitor all employee attendance records
- **Leave Approval**: Approve or decline leave requests
- **Task Assignment**: Assign tasks to employees and manage all tasks

## Default Test Users

You can create test users with different roles:

**Employee Account:**
- Email: employee@example.com
- Password: password123
- Role: employee

**Admin Account:**
- Email: admin@example.com
- Password: admin123
- Role: admin

## Technology Stack
- React 18
- Vite
- React Router v6
- Axios
- Tailwind CSS
- React Toastify
