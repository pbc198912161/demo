import React from 'react';
import { Subject } from '../types';

interface AttendanceChartProps {
  subjects: Subject[];
}

const AttendanceChart: React.FC<AttendanceChartProps> = ({ subjects }) => {
  const maxClasses = Math.max(...subjects.map(s => s.totalClasses));

  return (
    <div className="space-y-4">
      {subjects.map((subject) => {
        const attendancePercentage = (subject.attendedClasses / subject.totalClasses) * 100;
        const width = (subject.totalClasses / maxClasses) * 100;
        const attendedWidth = (subject.attendedClasses / maxClasses) * 100;
        
        return (
          <div key={subject.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">{subject.name}</h4>
                <p className="text-sm text-gray-600">{subject.code}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">{attendancePercentage.toFixed(1)}%</p>
                <p className="text-sm text-gray-600">
                  {subject.attendedClasses}/{subject.totalClasses} classes
                </p>
              </div>
            </div>
            
            <div className="relative">
              {/* Total classes bar (background) */}
              <div
                className="h-6 bg-gray-200 rounded-lg"
                style={{ width: `${width}%` }}
              ></div>
              
              {/* Attended classes bar (foreground) */}
              <div
                className={`h-6 rounded-lg absolute top-0 left-0 ${
                  attendancePercentage >= 85 ? 'bg-green-500' :
                  attendancePercentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${attendedWidth}%` }}
              ></div>
              
              {/* Percentage text overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-medium text-white">
                  {attendancePercentage.toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        );
      })}
      
      {/* Legend */}
      <div className="flex items-center space-x-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>≥85% (Excellent)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span>75-84% (Good)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span>&lt;75% (Critical)</span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceChart;