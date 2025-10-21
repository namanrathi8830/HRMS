# 🚀 CoreShift HRMS - Complete Human Resource Management System

[![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black)](https://nextjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.0+-purple)](https://prisma.io/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black)](https://vercel.com/)

## 📋 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🚀 Quick Start](#-quick-start)
- [🔧 Installation](#-installation)
- [📱 User Roles & Access](#-user-roles--access)
- [🤖 AI Models & Services](#-ai-models--services)
- [📊 Dashboard Features](#-dashboard-features)
- [🔌 API Endpoints](#-api-endpoints)
- [🗄️ Database Schema](#️-database-schema)
- [🚀 Deployment](#-deployment)
- [📈 Performance & Scalability](#-performance--scalability)
- [🔒 Security](#-security)
- [🧪 Testing](#-testing)
- [📚 Documentation](#-documentation)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🎯 Overview

CoreShift HRMS is a comprehensive, modern Human Resource Management System built with cutting-edge technologies. It provides a complete solution for managing employees, payroll, attendance, recruitment, leave management, and AI-powered HR analytics.

### 🌟 Key Highlights

- **🎨 Modern UI/UX**: Built with Next.js 15, Tailwind CSS, and Framer Motion
- **🤖 AI-Powered**: Custom AI models for resume screening, interview analysis, and attrition prediction
- **📱 Real-time**: WebSocket integration for live updates and notifications
- **🔐 Secure**: JWT authentication, role-based access control, and audit logging
- **📊 Analytics**: Comprehensive dashboards with charts and insights
- **🚀 Scalable**: Microservices architecture with optimized performance
- **✅ Production Ready**: Fully deployed on Vercel with working AI integration
- **🎯 OpenAI Whisper**: Advanced audio transcription for interview analysis
- **📈 Real-time Analytics**: Live dashboards with sample data

## ✨ Features

### 👥 **User Management**
- **Multi-role System**: Admin, HR, Manager, Employee roles
- **Profile Management**: Complete user profiles with avatars
- **Settings & Preferences**: Customizable user settings
- **Authentication**: Secure JWT-based authentication
- **Authorization**: Role-based access control

### 💰 **Payroll Management**
- **Salary Processing**: Automated payroll calculations
- **Tax Management**: Tax calculations and deductions
- **Benefits & Allowances**: Comprehensive benefits tracking
- **Payroll Reports**: Detailed payroll analytics
- **Export Functionality**: CSV, JSON, XLSX export options

### ⏰ **Attendance Management**
- **Time Tracking**: Clock in/out functionality
- **Overtime Management**: Overtime calculations and approvals
- **Attendance Reports**: Comprehensive attendance analytics
- **Shift Management**: Flexible shift scheduling
- **Real-time Monitoring**: Live attendance tracking

### 🎯 **Recruitment Management**
- **Job Postings**: Create and manage job openings
- **Application Tracking**: Complete application lifecycle
- **Candidate Evaluation**: AI-powered candidate screening
- **Interview Scheduling**: Automated interview management
- **Onboarding**: Streamlined new hire process

### 🏖️ **Leave Management**
- **Leave Requests**: Employee leave request system
- **Approval Workflow**: Manager and HR approval process
- **Leave Types**: Sick, vacation, personal, maternity, etc.
- **Real-time Notifications**: Instant leave status updates
- **Leave Analytics**: Comprehensive leave reporting

### 🤖 **AI-Powered Features**

#### **Resume Screening**
- **Custom AI Model**: Fine-tuned resume analysis
- **Skill Matching**: Job requirement vs candidate skills
- **Experience Analysis**: Years of experience evaluation
- **Education Assessment**: Educational background analysis
- **Recommendation Engine**: AI-powered candidate recommendations

#### **Interview Analysis**
- **OpenAI Whisper Integration**: Advanced audio transcription
- **Sentiment Analysis**: Interview sentiment evaluation
- **Performance Metrics**: Interview performance scoring
- **Communication Assessment**: Communication skills analysis
- **Technical Evaluation**: Technical competency assessment
- **Cultural Fit**: Cultural alignment analysis
- **Job Description Alignment**: AI analysis against job requirements
- **Real-time Analysis**: Live interview evaluation
- **Download Reports**: Comprehensive analysis reports
- **Send to Manager**: Instant analysis sharing

#### **Attrition Prediction**
- **Risk Assessment**: Employee attrition risk scoring
- **Early Warning System**: Proactive attrition alerts
- **Retention Strategies**: AI-suggested retention plans
- **Performance Correlation**: Performance vs attrition analysis

#### **Chatbot Assistant**
- **HR Queries**: Automated HR question answering
- **Policy Information**: Company policy assistance
- **Leave Inquiries**: Leave policy and status queries
- **General Support**: General HR support chatbot

### 📊 **Analytics & Reporting**
- **Dashboard Analytics**: Real-time KPI dashboards
- **Custom Reports**: Flexible reporting system
- **Data Visualization**: Interactive charts and graphs
- **Export Options**: Multiple export formats
- **Audit Logs**: Complete system audit trail

## 🏗️ Architecture

### **Frontend Architecture**
```
Frontend (Next.js 15)
├── App Router (Next.js 15)
├── TypeScript
├── Tailwind CSS
├── Framer Motion
├── Shadcn/ui Components
├── React Hook Form
├── Zod Validation
└── Socket.io Client
```

### **Backend Architecture**
```
Backend (Node.js + Express)
├── TypeScript
├── Prisma ORM
├── SQLite/PostgreSQL
├── JWT Authentication
├── Socket.io Server
├── AI Service Integration
├── File Upload Handling
└── Audit Logging
```

### **AI Services Architecture**
```
AI Services (Python)
├── Custom Resume Screener
├── Sentiment Analyzer
├── Attrition Predictor
├── Chatbot Assistant
├── Fine-tuned Models
└── API Integration
```

## 🚀 Quick Start

### **🌐 Live Demo**
- **Frontend**: https://frontend-j88h65lr3-naman-rathis-projects.vercel.app
- **Backend API**: https://backend-8mq9ubymb-naman-rathis-projects.vercel.app
- **Status**: ✅ **FULLY DEPLOYED & WORKING**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn
- Git

### **1. Clone the Repository**
```bash
git clone https://github.com/your-username/coreshift-hrms.git
cd coreshift-hrms
```

### **2. Install Dependencies**
```bash
# Install backend dependencies
cd HRMS-/backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### **3. Environment Setup**
```bash
# Backend environment variables
cd HRMS-/backend
cp .env.example .env

# Frontend environment variables
cd ../frontend
cp .env.example .env.local
```

### **4. Database Setup**
```bash
cd HRMS-/backend
npx prisma migrate dev
npx prisma generate
npm run seed
```

### **5. Start Development Servers**
```bash
# Start backend (Terminal 1)
cd HRMS-/backend
npm run dev

# Start frontend (Terminal 2)
cd HRMS-/frontend
npm run dev
```

### **6. Access the Application**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Database**: SQLite (dev.db)

## 🔧 Installation

### **Detailed Installation Steps**

#### **Backend Setup**
```bash
cd HRMS-/backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your configuration

# Database setup
npx prisma migrate dev
npx prisma generate

# Seed database
npm run seed

# Start development server
npm run dev
```

#### **Frontend Setup**
```bash
cd HRMS-/frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development server
npm run dev
```

#### **AI Services Setup**
```bash
cd HRMS-/ai-services

# Install Python dependencies
pip install -r requirements.txt

# Start AI services
python main.py
```

## 📱 User Roles & Access

### **🔐 Authentication System**

#### **Admin**
- Full system access
- User management
- System configuration
- Analytics and reports
- AI model management

#### **HR Manager**
- Employee management
- Recruitment oversight
- Leave approvals
- Payroll management
- Attendance monitoring

#### **Manager**
- Team management
- Leave approvals
- Performance tracking
- Team analytics
- Subordinate management

#### **Employee**
- Personal profile
- Leave requests
- Attendance tracking
- Payroll viewing
- Document access

### **🔑 Default Login Credentials**

#### **Admin Account**
```
Email: admin@coreshift.com
Password: admin123
Role: ADMIN
```

#### **HR Account**
```
Email: hr@coreshift.com
Password: hr123
Role: HR
```

#### **Manager Account**
```
Email: manager@coreshift.com
Password: manager123
Role: MANAGER
```

#### **Employee Account**
```
Email: employee@coreshift.com
Password: employee123
Role: EMPLOYEE
```

## 🤖 AI Models & Services

### **Custom AI Models**

#### **1. Resume Screener**
- **Model**: Fine-tuned BERT-based model
- **Purpose**: Automated resume screening and scoring
- **Features**:
  - Skill extraction and matching
  - Experience evaluation
  - Education assessment
  - Overall candidate scoring
  - Job requirement matching

#### **2. Sentiment Analyzer**
- **Model**: Custom sentiment analysis model
- **Purpose**: Interview sentiment and emotion analysis
- **Features**:
  - Real-time sentiment scoring
  - Emotion detection
  - Communication quality assessment
  - Interview performance evaluation

#### **3. Attrition Predictor**
- **Model**: Machine learning prediction model
- **Purpose**: Employee attrition risk prediction
- **Features**:
  - Risk scoring (0-100)
  - Early warning system
  - Retention recommendations
  - Performance correlation analysis

#### **4. Chatbot Assistant**
- **Model**: Conversational AI model
- **Purpose**: HR support and query handling
- **Features**:
  - Natural language processing
  - HR policy assistance
  - Leave inquiry handling
  - General HR support

### **AI Service Integration**

#### **API Endpoints**
```bash
# Resume Screening
POST /api/ai/resume-screening
{
  "resume_text": "candidate resume content",
  "job_description": "job requirements",
  "requirements": ["skill1", "skill2"]
}

# Interview Analysis
POST /api/ai/interview-analysis
{
  "interview_text": "interview transcript",
  "questions": ["question1", "question2"],
  "answers": ["answer1", "answer2"]
}

# Attrition Prediction
POST /api/ai/attrition-prediction
{
  "employee_data": {
    "performance_score": 85,
    "satisfaction_score": 78,
    "tenure_months": 24
  }
}

# Chatbot
POST /api/ai/chatbot
{
  "message": "What is the leave policy?",
  "context": "hr_policy"
}
```

#### **AI Model Configuration**
```typescript
// AI Service Configuration
const AI_CONFIG = {
  resume_screener: {
    model_url: "https://your-ai-service.onrender.com/resume-screening",
    timeout: 30000,
    retry_attempts: 3
  },
  sentiment_analyzer: {
    model_url: "https://your-ai-service.onrender.com/sentiment-analysis",
    timeout: 15000,
    retry_attempts: 2
  },
  attrition_predictor: {
    model_url: "https://your-ai-service.onrender.com/attrition-prediction",
    timeout: 20000,
    retry_attempts: 3
  },
  chatbot: {
    model_url: "https://your-ai-service.onrender.com/chatbot",
    timeout: 10000,
    retry_attempts: 2
  }
};
```

## 📊 Dashboard Features

### **Admin Dashboard**
- **System Overview**: Complete system metrics
- **User Management**: User creation and management
- **Organization Settings**: Company configuration
- **AI Model Management**: AI service monitoring
- **System Analytics**: Performance and usage analytics
- **Audit Logs**: Complete system audit trail

### **HR Dashboard**
- **Employee Management**: Employee lifecycle management
- **Recruitment Overview**: Hiring metrics and analytics
- **Leave Management**: Leave request approvals
- **Payroll Overview**: Payroll processing and analytics
- **Attendance Overview**: Attendance tracking and analytics
- **Performance Analytics**: Employee performance insights

### **Manager Dashboard**
- **Team Overview**: Team performance metrics
- **Leave Approvals**: Team leave request management
- **Performance Tracking**: Team performance monitoring
- **Attendance Monitoring**: Team attendance oversight
- **Goal Management**: Team goal setting and tracking

### **Employee Dashboard**
- **Personal Profile**: Personal information management
- **Leave Requests**: Leave request submission and tracking
- **Attendance**: Personal attendance tracking
- **Payroll**: Personal payroll information
- **Documents**: Personal document access

## 🔌 API Endpoints

### **Authentication Endpoints**
```bash
POST /api/auth/signin          # User login
POST /api/auth/signup          # User registration
POST /api/auth/refresh         # Token refresh
POST /api/auth/logout          # User logout
```

### **User Management Endpoints**
```bash
GET    /api/users              # Get all users
POST   /api/users              # Create user
GET    /api/users/:id          # Get user by ID
PUT    /api/users/:id          # Update user
DELETE /api/users/:id          # Delete user
GET    /api/user/profile       # Get current user profile
PUT    /api/user/profile       # Update user profile
```

### **Payroll Endpoints**
```bash
GET    /api/payroll/overview           # Payroll overview
GET    /api/payroll/overview/export    # Export payroll data
POST   /api/payroll/overview/process   # Process payroll
```

### **Attendance Endpoints**
```bash
GET    /api/attendance/overview            # Attendance overview
GET    /api/attendance/overview/export     # Export attendance data
POST   /api/attendance/overview/bulk-update # Bulk attendance update
```

### **Recruitment Endpoints**
```bash
GET    /api/recruitment/overview          # Recruitment overview
GET    /api/recruitment/overview/export   # Export recruitment data
POST   /api/recruitment/overview/bulk-update # Bulk recruitment update
```

### **Leave Management Endpoints**
```bash
GET    /api/leave/requests        # Get leave requests
POST   /api/leave/request         # Create leave request
PUT    /api/leave/request/:id/action # Approve/reject leave
GET    /api/leave/stats           # Get leave statistics
```

### **AI Service Endpoints**
```bash
POST   /api/ai/resume-screening      # Resume screening
POST   /api/ai/interview-analysis    # Interview analysis
POST   /api/ai/attrition-prediction  # Attrition prediction
POST   /api/ai/chatbot              # Chatbot interaction
```

### **Keep-Alive Service Endpoints**
```bash
GET    /api/keep-alive/status       # Get keep-alive status
POST   /api/keep-alive/start        # Start keep-alive service
POST   /api/keep-alive/stop         # Stop keep-alive service
POST   /api/keep-alive/ping         # Force ping AI service
GET    /api/keep-alive/health       # Health check
```

## 🗄️ Database Schema

### **Core Tables**

#### **Users Table**
```sql
CREATE TABLE User (
  id              String    @id @default(uuid())
  email           String    @unique
  firstName       String
  lastName        String
  password        String
  role            UserRole
  status          UserStatus
  employeeId      String?   @unique
  department      String?
  designation     String?
  reportingManagerId String?
  dateOfJoining   DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
);
```

#### **Payroll Table**
```sql
CREATE TABLE Payroll (
  id              String    @id @default(uuid())
  userId          String
  month           Int
  year            Int
  basicSalary     Float
  allowances      Float
  deductions      Float
  netSalary       Float
  status          PayrollStatus
  processedAt     DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
);
```

#### **Attendance Table**
```sql
CREATE TABLE Attendance (
  id              String    @id @default(uuid())
  userId          String
  date            DateTime
  clockIn         DateTime?
  clockOut        DateTime?
  totalHours      Float?
  overtimeHours   Float?
  status          AttendanceStatus
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
);
```

#### **Leave Table**
```sql
CREATE TABLE Leave (
  id              String    @id @default(uuid())
  userId          String
  leaveType       LeaveType
  startDate       DateTime
  endDate        DateTime
  daysRequested   Int
  reason          String
  status          LeaveStatus
  approvedBy      String?
  approvedAt      DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
);
```

### **AI Models Table**
```sql
CREATE TABLE AIModel (
  id              String    @id @default(uuid())
  name            String
  type            String
  version         String
  status          String
  accuracy        Float?
  lastTrained     DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
);
```

### **Audit Logs Table**
```sql
CREATE TABLE AuditLog (
  id              String    @id @default(uuid())
  userId          String
  action          String
  resource        String
  resourceId      String?
  ipAddress       String?
  userAgent       String?
  metadata        String?
  createdAt       DateTime  @default(now())
);
```

## 🚀 Deployment

### **✅ Current Deployment Status**

#### **🌐 Live URLs**
- **Frontend**: https://frontend-j88h65lr3-naman-rathis-projects.vercel.app
- **Backend API**: https://backend-8mq9ubymb-naman-rathis-projects.vercel.app
- **Status**: ✅ **FULLY OPERATIONAL**

#### **🔧 Latest Features Deployed**
- ✅ **AI Interview Analysis**: OpenAI Whisper integration for audio transcription
- ✅ **Role-based Dashboards**: Admin, HR, Manager, Employee dashboards with sample data
- ✅ **Resume Screening**: AI-powered candidate evaluation
- ✅ **Leave Management**: Complete leave request workflow
- ✅ **Payroll Management**: Comprehensive payroll processing
- ✅ **Attendance Tracking**: Real-time attendance monitoring
- ✅ **User Profile & Settings**: Complete user management system
- ✅ **Download Reports**: PDF/HTML report generation
- ✅ **Send to Manager**: Real-time analysis sharing

### **Vercel Deployment**

#### **1. Install Vercel CLI**
```bash
npm install -g vercel
```

#### **2. Login to Vercel**
```bash
vercel login
```

#### **3. Deploy Frontend**
```bash
cd HRMS-/frontend
vercel --prod
```

#### **4. Deploy Backend (Serverless Functions)**
```bash
cd HRMS-/backend
vercel --prod
```

#### **5. Environment Variables**
Set the following environment variables in Vercel:

```bash
# Database
DATABASE_URL="your-database-url"

# JWT
JWT_SECRET="your-jwt-secret"
JWT_REFRESH_SECRET="your-refresh-secret"

# AI Services
AI_SERVICE_URL="https://your-ai-service.onrender.com"

# API URLs
NEXT_PUBLIC_API_URL="https://your-backend.vercel.app"
```

### **Production Configuration**

#### **Frontend (Next.js)**
```javascript
// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['your-domain.com'],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
};

export default nextConfig;
```

#### **Backend (Node.js)**
```typescript
// Production configuration
const config = {
  port: process.env.PORT || 5001,
  database: {
    url: process.env.DATABASE_URL,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
  },
  ai: {
    serviceUrl: process.env.AI_SERVICE_URL,
  },
};
```

## 📈 Performance & Scalability

### **Performance Optimizations**

#### **Frontend Optimizations**
- **Code Splitting**: Automatic code splitting with Next.js
- **Image Optimization**: Next.js Image component
- **Lazy Loading**: Component lazy loading
- **Caching**: API response caching
- **Bundle Optimization**: Tree shaking and minification

#### **Backend Optimizations**
- **Database Indexing**: Optimized database queries
- **Connection Pooling**: Database connection pooling
- **Caching**: Redis caching for frequent queries
- **Compression**: Gzip compression
- **Rate Limiting**: API rate limiting

#### **AI Service Optimizations**
- **Model Caching**: Cached AI model responses
- **Batch Processing**: Batch AI requests
- **Async Processing**: Non-blocking AI operations
- **Error Handling**: Robust error handling
- **Retry Logic**: Automatic retry mechanisms

### **Scalability Features**

#### **Horizontal Scaling**
- **Load Balancing**: Multiple server instances
- **Database Sharding**: Database horizontal scaling
- **CDN Integration**: Global content delivery
- **Microservices**: Service-oriented architecture

#### **Vertical Scaling**
- **Resource Optimization**: CPU and memory optimization
- **Database Optimization**: Query optimization
- **Caching Strategy**: Multi-level caching
- **Monitoring**: Performance monitoring

## 🔒 Security

### **Authentication & Authorization**
- **JWT Tokens**: Secure token-based authentication
- **Role-Based Access**: Granular permission system
- **Password Hashing**: bcrypt password hashing
- **Session Management**: Secure session handling
- **Token Refresh**: Automatic token refresh

### **Data Security**
- **Input Validation**: Comprehensive input validation
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Cross-site scripting prevention
- **CSRF Protection**: Cross-site request forgery protection
- **Data Encryption**: Sensitive data encryption

### **API Security**
- **Rate Limiting**: API rate limiting
- **CORS Configuration**: Cross-origin resource sharing
- **Helmet.js**: Security headers
- **Audit Logging**: Complete audit trail
- **Error Handling**: Secure error handling

## 🧪 Testing

### **Test Coverage**
- **Unit Tests**: Component and function testing
- **Integration Tests**: API integration testing
- **E2E Tests**: End-to-end testing
- **Performance Tests**: Load and stress testing
- **Security Tests**: Security vulnerability testing

### **Testing Commands**
```bash
# Frontend tests
cd HRMS-/frontend
npm run test
npm run test:coverage
npm run test:e2e

# Backend tests
cd HRMS-/backend
npm run test
npm run test:coverage
npm run test:integration
```

## 📚 Documentation

### **API Documentation**
- **Swagger/OpenAPI**: Complete API documentation
- **Postman Collection**: API testing collection
- **Code Examples**: Usage examples
- **Error Codes**: Comprehensive error documentation

### **User Documentation**
- **User Guides**: Step-by-step user guides
- **Admin Guides**: Administrative documentation
- **Developer Guides**: Development documentation
- **Deployment Guides**: Deployment instructions

## 🤝 Contributing

### **Development Setup**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

### **Code Standards**
- **TypeScript**: Strict TypeScript usage
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **Conventional Commits**: Commit message standards
- **Code Review**: Peer code review process

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### **Getting Help**
- **Documentation**: Comprehensive documentation
- **Issues**: GitHub issues for bug reports
- **Discussions**: GitHub discussions for questions
- **Email**: support@coreshift.com

### **Common Issues**
- **Database Connection**: Check database configuration
- **Authentication**: Verify JWT configuration
- **AI Services**: Check AI service URLs
- **Deployment**: Verify environment variables

---

## 🎉 **Quick Start Script**

Use the provided start script for easy setup:

```bash
# Make the script executable
chmod +x start-simple.sh

# Run the start script
./start-simple.sh
```

This script will:
1. Install all dependencies
2. Setup the database
3. Seed initial data
4. Start all services
5. Open the application in your browser

---
