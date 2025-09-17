import React from "react";
import {
  ArrowLeft,
  Calendar,
  User,
  Book,
  ChevronDown,
  FileText,
  ClipboardList,
  BarChart3,
} from "lucide-react";

const StudentProfilePage = () => {
  const attendanceData = [
    { date: "18 October 2023", status: "Present" },
    { date: "19 October 2023", status: "Present" },
    { date: "1 November 2023", status: "Absent" },
    { date: "15 November 2023", status: "Present" },
  ];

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
        <h1 className="text-xl font-semibold">Student Profile</h1>
      </div>

      {/* Profile Section */}
      <div className="px-4 mb-6">
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center">
              <img
                src="/api/placeholder/64/64"
                alt="Profile"
                className="w-16 h-16 rounded-full"
              />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Kristen D'souza</h2>
              <p className="text-gray-400 text-sm">Roll No: 23EC001</p>
              <p className="text-gray-400 text-sm">
                3rd Sem, Computer Engineering
              </p>
              <p className="text-gray-400 text-sm">Batch: 2022-2026</p>
            </div>
          </div>

          {/* Attendance Overview */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Attendance Overview</span>
              <span className="text-2xl font-bold text-blue-400">85%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: "85%" }}
              ></div>
            </div>
          </div>

          {/* Absent Dates */}
          <div>
            <h3 className="text-sm font-medium mb-2">Absent Dates:</h3>
            <div className="grid grid-cols-2 gap-2">
              {attendanceData.map((record, index) => (
                <div key={index} className="text-xs">
                  <div className="flex items-center justify-between bg-gray-700 rounded px-2 py-1">
                    <span className="text-gray-300">{record.date}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        record.status === "Present"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {record.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Academic Records Section */}
      <div className="px-4 mb-6">
        <h3 className="text-lg font-medium mb-4">Academic Records</h3>

        <div className="bg-gray-800 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <FileText size={16} />
              </div>
              <div>
                <span className="font-medium">Filter</span>
                <div className="flex items-center gap-2 mt-1">
                  <button className="bg-gray-700 px-2 py-1 rounded text-xs">
                    Sort
                  </button>
                  <button className="bg-gray-700 px-2 py-1 rounded text-xs">
                    All
                  </button>
                  <button className="bg-gray-700 px-2 py-1 rounded text-xs">
                    Grades
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Sections */}
        <div className="space-y-3">
          {/* Tasks */}
          <div className="bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <ClipboardList size={20} className="text-blue-400" />
                <span className="font-medium">Assignments</span>
              </div>
              <ChevronDown size={20} className="text-gray-400" />
            </div>
          </div>

          {/* Projects */}
          <div className="bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Book size={20} className="text-green-400" />
                <span className="font-medium">Projects</span>
              </div>
              <ChevronDown size={20} className="text-gray-400" />
            </div>
          </div>

          {/* Assessments */}
          <div className="bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <BarChart3 size={20} className="text-purple-400" />
                <span className="font-medium">Assessments</span>
              </div>
              <ChevronDown size={20} className="text-gray-400" />
            </div>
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
            <Calendar size={24} className="text-gray-400" />
            <span className="text-xs text-gray-400">Calendar</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Book size={24} className="text-gray-400" />
            <span className="text-xs text-gray-400">Courses</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <User size={24} className="text-blue-400" />
            <span className="text-xs text-blue-400">Profile</span>
          </div>
        </div>
      </div>

      {/* Bottom padding for navigation */}
      <div className="h-20"></div>
    </div>
  );
};

export default StudentProfilePage;
