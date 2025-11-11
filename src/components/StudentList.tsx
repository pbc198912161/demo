import React from 'react';
import { Student } from '../types';
import { Users, Mail, TrendingUp, TrendingDown } from 'lucide-react';

interface StudentListProps {
  students: Student[];
  searchTerm: string;
}

const StudentList: React.FC<StudentListProps> = ({ students, searchTerm }) => {
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAttendanceStatus = (percentage: number) => {
    if (percentage >= 85) return { color: 'text-green-600', bg: 'bg-green-100', icon: TrendingUp };
    if (percentage >= 75) return { color: 'text-yellow-600', bg: 'bg-yellow-100', icon: TrendingUp };
    return { color: 'text-red-600', bg: 'bg-red-100', icon: TrendingDown };
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Students ({filteredStudents.length})</h3>
      </div>
      
      <div className="divide-y divide-gray-200">
        {filteredStudents.map((student) => {
          const status = getAttendanceStatus(student.overallAttendance);
          const StatusIcon = status.icon;
          
          return (
            <div key={student.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-gray-600" />
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900">{student.name}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{student.studentId}</span>
                      <span>•</span>
                      <span>Semester {student.semester}</span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Mail className="w-3 h-3" />
                        <span>{student.email}</span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className={`flex items-center space-x-2 px-3 py-2 rounded-full ${status.bg}`}>
                    <StatusIcon className={`w-4 h-4 ${status.color}`} />
                    <span className={`font-medium ${status.color}`}>
                      {student.overallAttendance.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Subject breakdown */}
              <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
                {student.subjects.slice(0, 4).map((subject) => {
                  const subjectPercentage = (subject.attendedClasses / subject.totalClasses) * 100;
                  return (
                    <div key={subject.id} className="text-center p-2 bg-gray-50 rounded-lg">
                      <p className="text-xs font-medium text-gray-900">{subject.code}</p>
                      <p className={`text-sm font-bold ${
                        subjectPercentage >= 85 ? 'text-green-600' :
                        subjectPercentage >= 75 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {subjectPercentage.toFixed(0)}%
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        
        {filteredStudents.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No students found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentList;