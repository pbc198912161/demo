import React, { useState } from 'react';
import { User, Calendar, BookOpen, MessageCircle, TrendingUp, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { mockSubjects, mockIssues } from '../utils/mockData';
import AttendanceChart from './AttendanceChart';
import IssueTracker from './IssueTracker';

interface StudentDashboardProps {
  user: any;
  onLogout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [newIssue, setNewIssue] = useState({
    subject: '',
    description: ''
  });

  const overallAttendance = mockSubjects.reduce((acc, subject) => acc + (subject.attendedClasses / subject.totalClasses) * 100, 0) / mockSubjects.length;

  const getAttendanceStatus = (percentage: number) => {
    if (percentage >= 85) return { color: 'text-green-600', bg: 'bg-green-100', status: 'Excellent' };
    if (percentage >= 75) return { color: 'text-yellow-600', bg: 'bg-yellow-100', status: 'Good' };
    return { color: 'text-red-600', bg: 'bg-red-100', status: 'Critical' };
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to an API
    console.log('New issue submitted:', newIssue);
    setNewIssue({ subject: '', description: '' });
    alert('Issue submitted successfully! Staff will review it shortly.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Welcome, {user.name}</h1>
              <p className="text-sm text-gray-600">{user.studentId} • {user.department}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="px-6">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'attendance', label: 'Attendance Records', icon: Calendar },
              { id: 'subjects', label: 'Subjects', icon: BookOpen },
              { id: 'issues', label: 'Issues & Support', icon: MessageCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Overall Attendance</p>
                    <p className="text-2xl font-bold text-gray-900">{overallAttendance.toFixed(1)}%</p>
                  </div>
                  <div className={`p-3 rounded-full ${getAttendanceStatus(overallAttendance).bg}`}>
                    <TrendingUp className={`w-6 h-6 ${getAttendanceStatus(overallAttendance).color}`} />
                  </div>
                </div>
                <p className={`text-sm ${getAttendanceStatus(overallAttendance).color} font-medium mt-2`}>
                  {getAttendanceStatus(overallAttendance).status}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Classes</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {mockSubjects.reduce((acc, subject) => acc + subject.totalClasses, 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Classes Attended</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {mockSubjects.reduce((acc, subject) => acc + subject.attendedClasses, 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance Overview</h3>
              <AttendanceChart subjects={mockSubjects} />
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Attendance Records</h3>
            <div className="space-y-3">
              {[
                { date: '2024-01-16', subject: 'Web Development', status: 'present', period: 'Period 3' },
                { date: '2024-01-15', subject: 'Database Management', status: 'absent', period: 'Period 2' },
                { date: '2024-01-15', subject: 'Data Structures', status: 'present', period: 'Period 1' },
                { date: '2024-01-14', subject: 'Operating Systems', status: 'late', period: 'Period 4' }
              ].map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-600">
                      {new Date(record.date).toLocaleDateString()}
                    </div>
                    <div className="font-medium text-gray-900">{record.subject}</div>
                    <div className="text-sm text-gray-500">{record.period}</div>
                  </div>
                  <div>
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      record.status === 'present' ? 'bg-green-100 text-green-800' :
                      record.status === 'absent' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'subjects' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockSubjects.map((subject) => {
              const attendancePercentage = (subject.attendedClasses / subject.totalClasses) * 100;
              const status = getAttendanceStatus(attendancePercentage);
              
              return (
                <div key={subject.id} className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">{subject.name}</h3>
                      <p className="text-sm text-gray-600">{subject.code} • {subject.faculty}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                      {attendancePercentage.toFixed(1)}%
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Attended</span>
                      <span className="text-gray-900">{subject.attendedClasses}/{subject.totalClasses} classes</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          attendancePercentage >= 85 ? 'bg-green-500' :
                          attendancePercentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${attendancePercentage}%` }}
                      ></div>
                    </div>
                    
                    {attendancePercentage < 75 && (
                      <p className="text-xs text-red-600 flex items-center mt-2">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Below minimum attendance requirement (75%)
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'issues' && (
          <div className="space-y-6">
            {/* Submit New Issue */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Attendance Issue</h3>
              <form onSubmit={handleIssueSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select
                    value={newIssue.subject}
                    onChange={(e) => setNewIssue({ ...newIssue, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select a subject</option>
                    {mockSubjects.map((subject) => (
                      <option key={subject.id} value={subject.name}>{subject.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newIssue.description}
                    onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe your attendance issue in detail..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Submit Issue
                </button>
              </form>
            </div>

            {/* Issue Tracker */}
            <IssueTracker issues={mockIssues.filter(issue => issue.studentId === user.studentId)} isStudent={true} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;