import { User, AttendanceRecord, Subject, Issue, Student } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@student.college.edu',
    role: 'student',
    department: 'Computer Science',
    studentId: 'CS001',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '2',
    name: 'Dr. Sarah Wilson',
    email: 'sarah.wilson@college.edu',
    role: 'staff',
    department: 'Computer Science',
    employeeId: 'EMP001',
    avatar: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Data Structures',
    code: 'CS201',
    totalClasses: 45,
    attendedClasses: 38,
    faculty: 'Dr. Sarah Wilson'
  },
  {
    id: '2',
    name: 'Database Management',
    code: 'CS202',
    totalClasses: 42,
    attendedClasses: 35,
    faculty: 'Dr. Mark Johnson'
  },
  {
    id: '3',
    name: 'Web Development',
    code: 'CS203',
    totalClasses: 40,
    attendedClasses: 32,
    faculty: 'Prof. Lisa Chen'
  },
  {
    id: '4',
    name: 'Operating Systems',
    code: 'CS204',
    totalClasses: 38,
    attendedClasses: 29,
    faculty: 'Dr. Robert Brown'
  }
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: '1',
    studentId: 'CS001',
    subject: 'Data Structures',
    date: '2024-01-15',
    status: 'present',
    period: 1,
    markedBy: 'Dr. Sarah Wilson'
  },
  {
    id: '2',
    studentId: 'CS001',
    subject: 'Database Management',
    date: '2024-01-15',
    status: 'absent',
    period: 2,
    markedBy: 'Dr. Mark Johnson'
  },
  {
    id: '3',
    studentId: 'CS001',
    subject: 'Web Development',
    date: '2024-01-16',
    status: 'late',
    period: 3,
    markedBy: 'Prof. Lisa Chen'
  }
];

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'John Doe',
    studentId: 'CS001',
    department: 'Computer Science',
    semester: 4,
    email: 'john.doe@student.college.edu',
    overallAttendance: 82.5,
    subjects: mockSubjects
  },
  {
    id: '2',
    name: 'Jane Smith',
    studentId: 'CS002',
    department: 'Computer Science',
    semester: 4,
    email: 'jane.smith@student.college.edu',
    overallAttendance: 89.2,
    subjects: mockSubjects
  },
  {
    id: '3',
    name: 'Mike Johnson',
    studentId: 'CS003',
    department: 'Computer Science',
    semester: 4,
    email: 'mike.johnson@student.college.edu',
    overallAttendance: 76.8,
    subjects: mockSubjects
  }
];

export const mockIssues: Issue[] = [
  {
    id: '1',
    studentId: 'CS001',
    studentName: 'John Doe',
    subject: 'Database Management',
    description: 'I was marked absent on Jan 15th but I attended the class. I have the notes to prove it.',
    status: 'pending',
    createdAt: '2024-01-16T10:30:00Z'
  },
  {
    id: '2',
    studentId: 'CS002',
    studentName: 'Jane Smith',
    subject: 'Web Development',
    description: 'Medical emergency on Jan 14th - have doctor\'s certificate. Please excuse absence.',
    status: 'resolved',
    createdAt: '2024-01-15T14:20:00Z',
    resolvedAt: '2024-01-16T09:00:00Z',
    response: 'Attendance updated. Medical certificate accepted.'
  }
];