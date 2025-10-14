export type UserRole = 'EMPLOYEE' | 'MANAGER' | 'HR' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
export type LeaveType = 'SICK' | 'CASUAL' | 'ANNUAL' | 'MATERNITY' | 'PATERNITY' | 'UNPAID';
export type LeaveStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
export type GoalStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'HALF_DAY' | 'LEAVE' | 'HOLIDAY';
export type DocumentType = 'RESUME' | 'ID_PROOF' | 'ADDRESS_PROOF' | 'EDUCATION' | 'EXPERIENCE' | 'CONTRACT' | 'POLICY' | 'OTHER';
export type PayrollStatus = 'DRAFT' | 'PROCESSED' | 'PAID';
export type LearningStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'EXPIRED';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  employeeId?: string;
  role: UserRole;
  status: UserStatus;
  department?: string;
  designation?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  dateOfJoining?: string;
  profilePicture?: string;
  reportingManagerId?: string;
  reportingManager?: User;
  createdAt: string;
  updatedAt: string;
}

export interface Leave {
  id: string;
  userId: string;
  user: User;
  type: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  appliedAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  status: GoalStatus;
  dueDate?: string;
  userId: string;
  user: User;
  managerId: string;
  manager: User;
  createdAt: string;
  updatedAt: string;
}

export interface Attendance {
  id: string;
  userId: string;
  user: User;
  date: string;
  checkIn?: string;
  checkOut?: string;
  hoursWorked?: number;
  status: AttendanceStatus;
  location?: string;
  createdAt: string;
}

export interface Document {
  id: string;
  userId: string;
  user: User;
  title: string;
  type: DocumentType;
  fileUrl: string;
  fileSize: number;
  verified: boolean;
  verifiedBy?: string;
  verifiedAt?: string;
  uploadedAt: string;
}

export interface Payroll {
  id: string;
  userId: string;
  user: User;
  month: string;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  grossSalary: number;
  netSalary: number;
  status: PayrollStatus;
  processedAt?: string;
}

export interface Learning {
  id: string;
  userId: string;
  user: User;
  courseTitle: string;
  courseDescription?: string;
  progress: number;
  status: LearningStatus;
  enrolledAt: string;
  completedAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
}

