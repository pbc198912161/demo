import React, { useState } from 'react';
import { User, LogIn, GraduationCap, Users } from 'lucide-react';

interface LoginProps {
  onLogin: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<'student' | 'staff'>('student');
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    const mockUser = {
      id: selectedRole === 'student' ? '1' : '2',
      name: selectedRole === 'student' ? 'John Doe' : 'Dr. Sarah Wilson',
      email: credentials.email || (selectedRole === 'student' ? 'john.doe@student.college.edu' : 'sarah.wilson@college.edu'),
      role: selectedRole,
      department: 'Computer Science',
      studentId: selectedRole === 'student' ? 'CS001' : undefined,
      employeeId: selectedRole === 'staff' ? 'EMP001' : undefined,
      avatar: selectedRole === 'student' 
        ? 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
        : 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=150'
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">College Portal</h1>
          <p className="text-gray-600">Attendance Tracking System</p>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Select Role</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedRole('student')}
              className={`flex items-center justify-center p-3 rounded-lg border transition-all duration-200 ${
                selectedRole === 'student'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <User className="w-5 h-5 mr-2" />
              Student
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole('staff')}
              className={`flex items-center justify-center p-3 rounded-lg border transition-all duration-200 ${
                selectedRole === 'staff'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <Users className="w-5 h-5 mr-2" />
              Staff
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder={selectedRole === 'student' ? 'student@college.edu' : 'staff@college.edu'}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <LogIn className="w-5 h-5 mr-2" />
            Login as {selectedRole === 'student' ? 'Student' : 'Staff Member'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Demo credentials are pre-filled. Just select your role and click login.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;