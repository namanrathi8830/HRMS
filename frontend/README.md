# CoreShift HRMS - Frontend

A modern, AI-powered Human Resource Management System built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

### Authentication
- **Sign In / Sign Up** - Secure authentication with JWT tokens
- **Role-based Access** - Different dashboards for Employee, Manager, HR, and Admin
- **Protected Routes** - Automatic redirect to sign-in if not authenticated
- **Token Refresh** - Automatic token refresh on expiry

### Employee Dashboard
- **Dashboard** - Overview of leave balance, goals, hours, and documents
- **Leave Requests** - Apply for leave, view history, and track status
- **Goals** - Kanban board to track personal goals (Not Started, In Progress, Completed)
- **Attendance** - Check-in/out, view attendance history
- **Documents** - Upload and manage personal documents (Resume, ID Proof, etc.)
- **Payroll** - View payslips and salary breakdown
- **Learning** - Track courses and learning progress

### Manager Dashboard
- **Dashboard** - Team overview, pending approvals, and team performance
- **Approvals** - Review and approve/reject team leave requests
- **My Team** - View direct reports
- **Team Goals** - Create and assign goals to team members
- **Team Attendance** - Monitor team attendance
- **Performance** - Track team performance metrics
- **Calendar** - Team calendar view

### HR Dashboard
- **Dashboard** - Organization-wide metrics and statistics
- **Employees** - View, edit, and manage all employees
- **Approvals** - Review all pending leave requests
- **Recruitment** - Manage open positions and candidates
- **Attendance** - Organization attendance overview
- **Payroll** - Manage payroll for all employees
- **Analytics** - HR analytics and insights
- **Reports** - Generate various HR reports

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI)
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📋 Prerequisites

- Node.js 20+ installed
- Backend API running on `http://localhost:5000` (or configure `NEXT_PUBLIC_API_URL`)

## 🔧 Installation

1. **Navigate to frontend directory**:
   \`\`\`bash
   cd /Users/namanrathi946/Desktop/FWC_HRMS/HRMS-/frontend
   \`\`\`

2. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

3. **Create environment file** (`.env.local`):
   \`\`\`env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   NEXT_PUBLIC_AI_API_URL=http://localhost:8000
   \`\`\`

4. **Start development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Test Credentials

### HR Account
- **Email**: e@company.com
- **Password**: 12345678
- **Access**: Full HR dashboard with employee management

### Manager Account
- **Email**: b@company.com
- **Password**: 12345678
- **Access**: Team management and approvals

### Employee Account
- **Email**: c@company.com
- **Password**: 12345678
- **Access**: Personal dashboard and features

## 📁 Project Structure

\`\`\`
frontend/
├── app/
│   ├── auth/
│   │   ├── signin/page.tsx        # Sign in page
│   │   └── signup/page.tsx        # Sign up page
│   ├── dashboard/
│   │   ├── layout.tsx             # Protected dashboard layout
│   │   ├── employee/              # Employee pages
│   │   │   ├── page.tsx           # Employee dashboard
│   │   │   ├── leaves/page.tsx    # Leave requests
│   │   │   ├── goals/page.tsx     # Personal goals
│   │   │   ├── attendance/page.tsx # Attendance tracking
│   │   │   ├── documents/page.tsx # Document management
│   │   │   ├── payroll/page.tsx   # Payslips
│   │   │   └── learning/page.tsx  # Learning & development
│   │   ├── manager/               # Manager pages
│   │   │   ├── page.tsx           # Manager dashboard
│   │   │   └── approvals/page.tsx # Leave approvals
│   │   └── hr/                    # HR pages
│   │       ├── page.tsx           # HR dashboard
│   │       └── employees/page.tsx # Employee management
│   ├── layout.tsx                 # Root layout with auth provider
│   ├── page.tsx                   # Landing page (redirects to signin)
│   └── globals.css                # Global styles
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx            # Role-based sidebar navigation
│   │   └── navbar.tsx             # Top navbar with user menu
│   └── ui/                        # shadcn/ui components
├── contexts/
│   └── auth-context.tsx           # Authentication context
├── lib/
│   ├── api.ts                     # API client and endpoints
│   ├── types.ts                   # TypeScript types
│   └── utils.ts                   # Utility functions
├── package.json
├── tsconfig.json
└── README.md
\`\`\`

## 🎨 Features Overview

### Role-Based Navigation
The sidebar automatically updates based on the user's role:
- **Employees** see: Dashboard, Leaves, Goals, Attendance, Documents, Payroll, Learning
- **Managers** see: Dashboard, Team, Approvals, Goals, Attendance, Performance, Calendar
- **HR/Admin** see: Dashboard, Employees, Approvals, Recruitment, Attendance, Payroll, Analytics, Reports

### Responsive Design
- Fully responsive layout for mobile, tablet, and desktop
- Mobile-friendly navigation
- Touch-friendly UI components

### Real-time Updates
- Automatic token refresh
- Optimistic UI updates
- Error handling with user feedback

### Data Visualization
- Charts for productivity, attendance, and performance
- Kanban boards for goals and learning
- Progress bars for task completion
- Calendar views for attendance

## 🔐 Authentication Flow

1. User visits any page
2. If not authenticated, redirected to `/auth/signin`
3. After successful login:
   - Access token stored in localStorage
   - Refresh token stored in localStorage
   - User data loaded from `/api/auth/me`
   - Redirected to role-appropriate dashboard:
     - HR/Admin → `/dashboard/hr`
     - Manager → `/dashboard/manager`
     - Employee → `/dashboard/employee`
4. Protected routes check authentication in layout
5. Token automatically refreshed on 401 response

## 🎯 Next Steps

To complete the frontend, you can:

1. **Add more pages**:
   - Manager team page, goals, performance, calendar
   - HR approvals, recruitment, attendance, payroll, analytics, reports
   - Employee profile page
   - Settings page

2. **Enhance features**:
   - Add real-time notifications with Socket.io
   - Implement file download functionality
   - Add export to PDF/Excel for reports
   - Add dark mode support

3. **Improve UX**:
   - Add loading skeletons
   - Implement optimistic updates
   - Add toast notifications
   - Add form validation feedback

4. **Testing**:
   - Add unit tests with Jest
   - Add integration tests
   - Add E2E tests with Playwright

5. **Performance**:
   - Implement React Query for caching
   - Add image optimization
   - Implement code splitting
   - Add service worker for offline support

## 🐛 Troubleshooting

### Port already in use
\`\`\`bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
\`\`\`

### Module not found
\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
\`\`\`

### API connection error
- Ensure backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS settings in backend

### Authentication issues
- Clear localStorage
- Check if JWT_SECRET matches between frontend and backend
- Verify API endpoints are accessible

## 📚 Documentation

For full API documentation, see [DOCUMENTATION.md](../DOCUMENTATION.md) in the root directory.

## 🤝 Contributing

When adding new features:
1. Follow existing code structure
2. Use TypeScript strictly
3. Follow component naming conventions
4. Add proper error handling
5. Update this README if needed

## 📄 License

This project is part of CoreShift HRMS - AI-Powered Human Resource Management System.

---

**Built with ❤️ using Next.js 15 and TypeScript**
