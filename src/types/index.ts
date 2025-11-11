export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'staff';
  department?: string;
  studentId?: string;
  employeeId?: string;
  avatar?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  subject: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  period: number;
  markedBy: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  totalClasses: number;
  attendedClasses: number;
  faculty: string;
}

export interface Issue {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  description: string;
  status: 'pending' | 'resolved' | 'in-progress';
  createdAt: string;
  resolvedAt?: string;
  response?: string;
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  department: string;
  semester: number;
  email: string;
  overallAttendance: number;
  subjects: Subject[];
}