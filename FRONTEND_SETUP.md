# 🚀 Frontend Quick Start Guide

## What's Been Built

I've created a comprehensive frontend for the CoreShift HRMS system with the following features:

### ✅ Completed Features

#### 1. **Authentication System**
- ✅ Sign in page (`/auth/signin`)
- ✅ Sign up page (`/auth/signup`)
- ✅ JWT authentication with auto-refresh
- ✅ Protected routes
- ✅ Role-based redirects

#### 2. **Employee Dashboard** (`/dashboard/employee`)
- ✅ Dashboard with stats overview
- ✅ Leave requests with full CRUD
- ✅ Goals kanban board
- ✅ Attendance check-in/out
- ✅ Document upload management
- ✅ Payroll and payslips view
- ✅ Learning & development tracker

#### 3. **Manager Dashboard** (`/dashboard/manager`)
- ✅ Manager overview dashboard
- ✅ Team leave approvals
- ✅ Approve/reject with reasons

#### 4. **HR Dashboard** (`/dashboard/hr`)
- ✅ HR overview with org stats
- ✅ Employee management (view, edit, deactivate)
- ✅ Role and status updates
- ✅ Manager assignment

#### 5. **Core Infrastructure**
- ✅ API client with axios
- ✅ TypeScript types
- ✅ Authentication context
- ✅ Role-based sidebar navigation
- ✅ Responsive navbar with user menu
- ✅ Beautiful UI with shadcn/ui components
- ✅ Animations with Framer Motion

## 🏃 How to Run

### 1. Start the Backend (if not already running)
\`\`\`bash
cd /Users/namanrathi946/Desktop/FWC_HRMS/HRMS-/backend
npm run dev
\`\`\`

Backend should be running on: `http://localhost:5000`

### 2. Start the Frontend
\`\`\`bash
cd /Users/namanrathi946/Desktop/FWC_HRMS/HRMS-/frontend
npm run dev
\`\`\`

Frontend will be available at: `http://localhost:3000`

### 3. Test the Application

#### Test Credentials:

**HR Account:**
- Email: `e@company.com`
- Password: `12345678`
- Access: Full HR dashboard, employee management

**Manager Account:**
- Email: `b@company.com`
- Password: `12345678`
- Access: Team management, leave approvals

**Employee Account:**
- Email: `c@company.com`
- Password: `12345678`
- Access: Personal dashboard, leave requests, goals, etc.

## 📱 Testing Flow

1. **Go to** `http://localhost:3000`
2. **Sign in** with any of the test credentials
3. **Explore** the role-based dashboard
4. **Try features**:
   - Employee: Request leave, update goals, check-in/out
   - Manager: Approve leaves from your team
   - HR: Manage employees, change roles/status

## 🎨 Features by Role

### Employee Features
- **Dashboard**: Overview of your stats
- **Leaves**: Request and track leaves
- **Goals**: Kanban board with drag-to-update
- **Attendance**: Check-in/out with hours tracking
- **Documents**: Upload and verify documents
- **Payroll**: View payslips and earnings
- **Learning**: Track course progress

### Manager Features
- **Dashboard**: Team overview
- **Approvals**: Approve/reject team leaves
- **Team**: View direct reports
- **Goals**: Assign goals to team
- **Performance**: Track team metrics

### HR Features
- **Dashboard**: Organization metrics
- **Employees**: Full employee management
  - Edit roles (EMPLOYEE, MANAGER, HR, ADMIN)
  - Change status (ACTIVE, INACTIVE, ON_LEAVE)
  - Assign managers
  - Update department/designation
  - Deactivate users
- **Approvals**: Review all leave requests
- **Recruitment**: (Placeholder)
- **Analytics**: (Placeholder)
- **Reports**: (Placeholder)

## 🔄 API Integration

All pages are fully integrated with the backend API:
- `/api/auth/*` - Authentication
- `/api/users/*` - User management
- `/api/leaves/*` - Leave management
- `/api/goals/*` - Goal management
- `/api/attendance/*` - Attendance
- `/api/documents/*` - Document upload
- `/api/payroll/*` - Payroll data
- `/api/learning/*` - Learning courses

## 🎯 Key Files

- `lib/api.ts` - All API endpoints
- `lib/types.ts` - TypeScript interfaces
- `contexts/auth-context.tsx` - Authentication state
- `components/layout/sidebar.tsx` - Role-based navigation
- `app/dashboard/*/` - All dashboard pages

## 🔧 Environment Setup

Create `/frontend/.env.local`:
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_AI_API_URL=http://localhost:8000
\`\`\`

## 🐛 Common Issues

### Backend not running
- Ensure backend is running on port 5000
- Check backend logs for errors

### CORS errors
- Backend must allow origin `http://localhost:3000`
- Check `ALLOWED_ORIGINS` in backend `.env`

### Auth not working
- Clear browser localStorage
- Check if JWT tokens match between frontend/backend

## 📸 What You'll See

1. **Login Screen**: Clean, modern sign-in page
2. **Role-based Dashboard**: Different for each role
3. **Sidebar Navigation**: Changes based on role
4. **Beautiful UI**: Modern cards, badges, animations
5. **Functional Features**: All CRUD operations work
6. **Real Data**: Fetches from backend API

## 🚀 Next Steps

The core frontend is complete! You can now:

1. **Add more pages**: Complete remaining manager/HR pages
2. **Enhance features**: Add real-time notifications
3. **Improve UX**: Add loading states, better error handling
4. **Add tests**: Unit and E2E tests
5. **Deploy**: Deploy to Vercel or similar platform

## 💡 Tips

- All components use TypeScript for type safety
- Forms use React Hook Form + Zod validation
- UI components from shadcn/ui (Radix UI)
- Animations with Framer Motion for smooth transitions
- Date formatting with date-fns
- Axios for API calls with auto token refresh

## 📞 Support

If you encounter issues:
1. Check browser console for errors
2. Check network tab for API calls
3. Verify backend is running
4. Check environment variables
5. Clear cache and localStorage

---

**Enjoy your new HRMS frontend! 🎉**

