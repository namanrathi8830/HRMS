# 🎉 CoreShift HRMS - Quick Start Guide

## ✅ Services Running

- **Backend API**: http://localhost:5001
- **Frontend**: http://localhost:3000
- **Status**: ✅ All services are LIVE and WORKING!

## 🔑 Test Login Credentials

All passwords are: `12345678`

### HR Admin Login
```
Email: hr@company.com
Password: 12345678
Role: HR Admin
```

### Manager Login
```
Email: manager@company.com
Password: 12345678
Role: Manager
```

### Employee Logins
```
Email: employee@company.com
Password: 12345678
Role: Employee
```

```
Email: alice@company.com
Password: 12345678
Role: Employee
```

## 🚀 How to Use

1. **Open your browser** and go to: http://localhost:3000
2. You'll be automatically redirected to the **Sign In** page
3. **Enter any of the credentials** above (start with HR to see all features)
4. Click **Sign In**
5. Explore the dashboard! 🎊

## 📱 Available Features Based on Role

### HR Dashboard
- Employee Management (view all employees)
- Leave Approvals
- Recruitment & Resume Screening (AI-powered)
- Payroll Management
- Analytics & Reports
- Organization-wide statistics

### Manager Dashboard
- Team Management
- Leave Approvals for team members
- Team Goals & Performance
- Attendance tracking for team
- Calendar view

### Employee Dashboard
- Personal Dashboard
- Leave Requests
- My Goals
- Attendance (Check-in/Check-out)
- Documents
- Payroll/Payslips
- Learning & Development

## 🛠️ Backend API Endpoints

The backend is running on port 5001 with the following main routes:

- **Authentication**: http://localhost:5001/api/auth
- **Users**: http://localhost:5001/api/users
- **Leaves**: http://localhost:5001/api/leaves
- **Goals**: http://localhost:5001/api/goals
- **Attendance**: http://localhost:5001/api/attendance
- **Payroll**: http://localhost:5001/api/payroll
- **Documents**: http://localhost:5001/api/documents
- **Learning**: http://localhost:5001/api/learning
- **Notifications**: http://localhost:5001/api/notifications

## ✅ Database Status

- **Type**: SQLite
- **Location**: `/Users/namanrathi946/Desktop/FWC_HRMS/HRMS-/backend/prisma/dev.db`
- **Users Created**: 8 test users (including the 4 listed above)
- **Status**: ✅ Fresh database with migrations applied

## 🔧 Troubleshooting

If you encounter any issues:

1. **Login fails**: Make sure both backend (port 5001) and frontend (port 3000) are running
2. **Port conflicts**: Check if ports 3000 or 5001 are in use
3. **Reset database**: Run `npx prisma migrate reset` in the backend directory

## 🎨 UI/UX Features

- Modern, clean design with TailwindCSS
- Responsive layout (works on desktop, tablet, mobile)
- Smooth animations with Framer Motion
- Interactive data visualizations with Recharts
- Role-based navigation (different menus for different roles)
- Real-time updates ready (Socket.io configured)

---

**Enjoy exploring your CoreShift HRMS! 🚀**

*Last Updated: October 13, 2025*

