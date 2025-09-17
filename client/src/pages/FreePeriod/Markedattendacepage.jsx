import React, { useState } from 'react';
import { ArrowLeft, Bluetooth, Clock, CheckCircle, XCircle, Calendar, User, Book, BarChart3 } from 'lucide-react';

const AttendancePage = () => {
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  
  const recentLogs = [
    { date: 'Today, 8:00 AM', status: 'Present', color: 'text-green-400' },
    { date: 'Yesterday, 08:30 AM', status: 'Present', color: 'text-green-400' },
    { date: 'Mon, 08:45 AM', status: 'Absent', color: 'text-red-400' }
  ];

  const handleMarkPresent = () => {
    setAttendanceMarked(true);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-4 py-2 text-sm">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-2 bg-white rounded-sm"></div>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-4 h-full bg-white rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center px-4 py-4">
        <ArrowLeft size={24} className="text-white mr-4" />
        <h1 className="text-xl font-semibold">Mark Attendance</h1>
      </div>

      {/* Main Content */}
      <div className="px-4 mb-8">
        {!attendanceMarked ? (
          <>
            {/* Bluetooth Section */}
            <div className="bg-blue-600 rounded-lg p-6 mb-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                  <Bluetooth size={32} className="text-white" />
                </div>
              </div>
              <h2 className="text-lg font-semibold mb-2">Mark Attendance</h2>
              <p className="text-blue-100 text-sm mb-4">
                Tap the button below to broadcast your presence via Bluetooth to mark attendance automatically.
              </p>
              <button 
                onClick={handleMarkPresent}
                className="bg-blue-500 hover:bg-blue-400 px-8 py-3 rounded-lg font-medium transition-colors"
              >
                Mark as Present
              </button>
              <p className="text-xs text-blue-200 mt-3">
                Your attendance will be confirmed shortly by the instructor via Bluetooth proximity.
              </p>
            </div>
          </>
        ) : (
          <div className="bg-green-600 rounded-lg p-6 mb-6 text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle size={48} className="text-white" />
            </div>
            <h2 className="text-lg font-semibold mb-2">Attendance Marked!</h2>
            <p className="text-green-100 text-sm">
              Your attendance has been successfully recorded.
            </p>
          </div>
        )}

        {/* Recent Logs Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Recent Logs</h3>
          <div className="space-y-3">
            {recentLogs.map((log, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                    <Clock size={16} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{log.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {log.status === 'Present' ? (
                    <CheckCircle size={16} className="text-green-400" />
                  ) : (
                    <XCircle size={16} className="text-red-400" />
                  )}
                  <span className={`text-sm font-medium ${log.color}`}>
                    {log.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700">
        <div className="flex justify-around py-3">
          <div className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 bg-gray-600 rounded"></div>
            <span className="text-xs text-gray-400">Dashboard</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Calendar size={24} className="text-blue-400" />
            <span className="text-xs text-blue-400">Calendar</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Book size={24} className="text-gray-400" />
            <span className="text-xs text-gray-400">Courses</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <User size={24} className="text-gray-400" />
            <span className="text-xs text-gray-400">Profile</span>
          </div>
        </div>
      </div>

      {/* Bottom padding for navigation */}
      <div className="h-20"></div>
    </div>
  );
};

export default AttendancePage;