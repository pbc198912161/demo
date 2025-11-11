import React, { useState } from 'react';
import { Issue } from '../types';
import { Clock, CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';

interface IssueTrackerProps {
  issues: Issue[];
  isStudent: boolean;
}

const IssueTracker: React.FC<IssueTrackerProps> = ({ issues, isStudent }) => {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [response, setResponse] = useState('');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'in-progress': return <AlertCircle className="w-4 h-4 text-blue-600" />;
      case 'resolved': return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleResolveIssue = () => {
    if (selectedIssue && response.trim()) {
      // In a real app, this would update via API
      alert('Issue resolved successfully!');
      setSelectedIssue(null);
      setResponse('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {isStudent ? 'My Issues' : 'Student Issues'} ({issues.length})
          </h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {issues.map((issue) => (
            <div key={issue.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {getStatusIcon(issue.status)}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                      {issue.status.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(issue.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    {!isStudent && (
                      <p className="font-medium text-gray-900">{issue.studentName}</p>
                    )}
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Subject:</span> {issue.subject}
                    </p>
                    <p className="text-gray-700">{issue.description}</p>
                    
                    {issue.status === 'resolved' && issue.response && (
                      <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm font-medium text-green-800 mb-1">Resolution:</p>
                        <p className="text-sm text-green-700">{issue.response}</p>
                        {issue.resolvedAt && (
                          <p className="text-xs text-green-600 mt-1">
                            Resolved on {new Date(issue.resolvedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                {!isStudent && issue.status === 'pending' && (
                  <button
                    onClick={() => setSelectedIssue(issue)}
                    className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Respond
                  </button>
                )}
              </div>
            </div>
          ))}
          
          {issues.length === 0 && (
            <div className="p-12 text-center">
              <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {isStudent ? 'No issues reported yet.' : 'No issues to review.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Response Modal */}
      {selectedIssue && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Respond to Issue</h3>
            
            <div className="space-y-3 mb-4">
              <div>
                <span className="text-sm font-medium text-gray-700">Student:</span>
                <span className="text-sm text-gray-900 ml-2">{selectedIssue.studentName}</span>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">Subject:</span>
                <span className="text-sm text-gray-900 ml-2">{selectedIssue.subject}</span>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">Issue:</span>
                <p className="text-sm text-gray-900 mt-1">{selectedIssue.description}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Response
                </label>
                <textarea
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Provide your response to resolve this issue..."
                />
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={handleResolveIssue}
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Resolve Issue
                </button>
                <button
                  onClick={() => {
                    setSelectedIssue(null);
                    setResponse('');
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueTracker;