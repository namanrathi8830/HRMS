# 🏢 CoreShift HRMS - AI-Powered Human Resource Management System

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black.svg)

A next-generation, AI-powered Human Resource Management System with a beautiful interactive UI and comprehensive HR features.

## ✨ Key Features

### 🎨 **Enhanced Interactive Sidebar**
- **Expand/Collapse on Hover** - Smooth 500ms animations
- **Curved Edges** - Modern design with top & bottom curves
- **Staggered Animations** - Menu items animate with 30ms delays
- **Micro-interactions** - Icon rotation, scaling, and smooth transitions
- **Tooltips** - Context-aware tooltips in collapsed mode
- **Clean Design** - No shadow effects for modern flat UI

### 🔐 **Authentication & Authorization**
- Multi-role authentication (Employee, Manager, HR, Admin)
- JWT-based security with access & refresh tokens
- Role-based access control (RBAC)
- Protected routes with automatic redirects

### 👥 **User Management**
- Employee profiles with comprehensive information
- Manager-employee hierarchy
- Department & designation management
- User status tracking

### 📋 **Leave Management**
- Multiple leave types (Sick, Casual, Earned, Maternity, etc.)
- Approval workflows
- Leave balance tracking
- Calendar integration

### ⏰ **Attendance Management**
- Check-in/Check-out functionality
- Hours tracking
- Location tracking (Office, Remote, Field)
- Attendance history and reports

### 🎯 **Goal Management**
- Goal setting with Kanban board
- Status tracking (Not Started, In Progress, Completed)
- Manager assignment capabilities
- Progress monitoring

### 📄 **Document Management**
- File upload and storage
- Document verification system
- Compliance features (encryption, retention)
- Multiple document types support

### 💰 **Payroll System**
- Salary breakdown
- Monthly payroll processing
- Payslip generation
- Tax and deduction calculations

### 📚 **Learning & Development**
- Course management
- Progress tracking
- Certificate management
- Provider integration

### 🤖 **AI-Powered Features**
- Resume screening (GPT-4)
- Sentiment analysis
- Attrition prediction
- HR chatbot

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.5.4 (App Router)
- **UI Library**: React 19
- **Styling**: TailwindCSS 4
- **Components**: shadcn/ui (Radix UI)
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Animations**: Framer Motion

### Backend
- **Runtime**: Node.js 20
- **Framework**: Express.js 5
- **Database**: Prisma ORM
- **DB Engine**: SQLite (dev) / PostgreSQL (prod)
- **Authentication**: JWT + bcryptjs
- **Real-time**: Socket.io
- **Queue**: BullMQ + Redis (optional)
- **Logging**: Pino

### AI Services
- **Framework**: FastAPI (Python)
- **AI Model**: OpenAI GPT-4
- **NLP**: TextBlob

## 📦 Installation

### Prerequisites
- Node.js 20+
- Python 3.11+
- SQLite (for dev) or PostgreSQL (for prod)
- Redis (optional for dev)

### Backend Setup
```bash
cd backend
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configurations

# Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev --name init

# Start backend
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your configurations

# Start frontend
npm run dev
```

### AI Services Setup (Optional)
```bash
cd ai-services
pip install -r requirements.txt

# Setup environment
cp .env.example .env
# Add your OpenAI API key

# Start AI services
uvicorn main:app --reload --port 8000
```

## 🚀 Quick Start

### Using Helper Scripts
```bash
# Clear any existing processes
./clear-ports.sh

# Start all services
./start-simple.sh

# Or start individually
./start-backend.sh
```

### Manual Start
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

## 🔑 Test Credentials

| Role     | Email               | Password  |
|----------|---------------------|-----------|
| HR       | e@company.com       | 12345678  |
| Manager  | b@company.com       | 12345678  |
| Employee | c@company.com       | 12345678  |

## 📚 Documentation

- **[Complete Documentation](./DOCUMENTATION.md)** - Full system documentation
- **[Frontend Setup](./FRONTEND_SETUP.md)** - Frontend configuration guide
- **[Quick Start Guide](./QUICK_START.md)** - Get started quickly
- **[Sidebar Features](./SIDEBAR_FEATURES.md)** - Interactive sidebar documentation
- **[API Reference](./DOCUMENTATION.md#api-reference)** - API endpoints

## 🎨 UI Components

### Interactive Sidebar
- **Collapsed Width**: 80px (icon-only)
- **Expanded Width**: 256px (full view)
- **Animation Duration**: 500ms
- **Features**: Curved edges, staggered animations, tooltips

### Dashboard Layouts
- **Employee Dashboard**: Personal metrics and activities
- **Manager Dashboard**: Team overview and approvals
- **HR Dashboard**: Organization-wide analytics
- **Admin Dashboard**: System administration

## 🗄️ Database Schema

### Core Models (14 total)
- **User** - Employee data and authentication
- **Leave** - Leave requests and approvals
- **Attendance** - Daily attendance records
- **Goal** - Personal and team objectives
- **Document** - File management
- **Payroll** - Salary and compensation
- **Performance** - Reviews and feedback
- **Learning** - Training and development
- **JobPosting** - Open positions
- **Application** - Candidate applications
- **Interview** - Interview scheduling
- **Notification** - Real-time alerts
- **AuditLog** - System activity tracking
- **SystemConfig** - Application settings

## 🔧 Environment Variables

### Backend (.env)
```env
DATABASE_URL="file:./dev.db"
PORT=5001
NODE_ENV=development
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3002
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5001
```

### AI Services (.env)
```env
OPENAI_API_KEY=your-openai-api-key
```

## 🧪 Testing

```bash
# Run backend tests
cd backend && npm test

# Run frontend tests
cd frontend && npm test

# Test leave flow
./TEST_LEAVE_FLOW.sh
```

## 📈 Performance

- **Frontend**: Optimized with Next.js 15 Turbo
- **Backend**: Efficient Prisma queries
- **Animations**: 60fps with GPU acceleration
- **API**: Rate limiting and caching enabled

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- CORS protection
- Rate limiting
- Input validation (Zod)
- SQL injection protection (Prisma)
- Audit logging

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel deploy
```

### Backend (Railway/Render)
```bash
cd backend
# Deploy using Railway CLI or Render dashboard
```

### Database (PostgreSQL)
```bash
# Update DATABASE_URL in .env to PostgreSQL connection string
npx prisma migrate deploy
```

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For issues or questions:
- Check the [Documentation](./DOCUMENTATION.md)
- Review [Troubleshooting Guide](./DOCUMENTATION.md#troubleshooting)
- Open an issue on GitHub

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- shadcn for the beautiful UI components
- Prisma team for the excellent ORM
- OpenAI for GPT-4 API

---

**Built with ❤️ by the CoreShift Team**

*Last Updated: October 14, 2025*

