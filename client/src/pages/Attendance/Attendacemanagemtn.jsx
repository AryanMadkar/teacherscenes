import React, { useState } from "react";
import {
  Home,
  Users,
  Calendar,
  BarChart3,
  User,
  ArrowLeft,
  MoreVertical,
} from "lucide-react";

const AttendanceManagement = () => {
  const [activeTab, setActiveTab] = useState("analytics");

  // Sample data for the donut chart
  const attendanceData = {
    present: 75,
    absent: 15,
    late: 10,
  };

  const absentStudents = [
    {
      name: "Aarav Sharma",
      class: "Class 10A",
      avatar: "AS",
      bgColor: "bg-blue-500",
    },
    {
      name: "Saket Singh",
      class: "Class 10A",
      avatar: "SS",
      bgColor: "bg-green-500",
    },
    {
      name: "Raj Patel",
      class: "Class 10A",
      avatar: "RP",
      bgColor: "bg-purple-500",
    },
    {
      name: "Amit Kumar",
      class: "Class 10A",
      avatar: "AK",
      bgColor: "bg-orange-500",
    },
  ];

  const calendarDays = [
    ["M", "T", "W", "T", "F", "S", "S"],
    [null, null, null, null, 1, 2, 3],
    [4, 5, 6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, 22, 23, 24],
    [25, 26, 27, 28, 29, 30, 31],
  ];

  const NavBar = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800">
      <div className="flex justify-around py-2">
        {[
          { icon: Home, label: "Home", id: "home" },
          { icon: Users, label: "Students", id: "students" },
          { icon: Calendar, label: "Calendar", id: "calendar" },
          { icon: BarChart3, label: "Analytics", id: "analytics" },
          { icon: User, label: "Profile", id: "profile" },
        ].map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              activeTab === id
                ? "text-blue-400 bg-gray-800"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            <Icon size={20} />
            <span className="text-xs mt-1">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const DonutChart = () => {
    const total =
      attendanceData.present + attendanceData.absent + attendanceData.late;
    const presentPercentage = (attendanceData.present / total) * 100;
    const absentPercentage = (attendanceData.absent / total) * 100;
    const latePercentage = (attendanceData.late / total) * 100;

    return (
      <div className="relative w-40 h-40 mx-auto">
        <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#374151"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#3B82F6"
            strokeWidth="8"
            strokeDasharray={`${presentPercentage * 2.51} 251.2`}
            strokeLinecap="round"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#EF4444"
            strokeWidth="8"
            strokeDasharray={`${absentPercentage * 2.51} 251.2`}
            strokeDashoffset={`-${presentPercentage * 2.51}`}
            strokeLinecap="round"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#F59E0B"
            strokeWidth="8"
            strokeDasharray={`${latePercentage * 2.51} 251.2`}
            strokeDashoffset={`-${
              (presentPercentage + absentPercentage) * 2.51
            }`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{total}</div>
            <div className="text-xs text-gray-400">Students</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen pb-20">
      {/* Header */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-semibold">Attendance Management</h1>
          </div>
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Real-time Status */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Real-time Status</h2>
          <p className="text-gray-400 text-sm mb-4">
            Current classroom attendance overview
          </p>

          <DonutChart />

          <div className="flex justify-center space-x-6 mt-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-300">Present</span>
              </div>
              <div className="text-lg font-semibold text-white">
                {attendanceData.present}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-300">Absent</span>
              </div>
              <div className="text-lg font-semibold text-white">
                {attendanceData.absent}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-300">Late</span>
              </div>
              <div className="text-lg font-semibold text-white">
                {attendanceData.late}
              </div>
            </div>
          </div>
        </div>

        {/* Absent Students */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Absent Students</h2>
          <p className="text-gray-400 text-sm mb-4">
            List of students currently not present
          </p>

          <div className="space-y-3">
            {absentStudents.map((student, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl p-3 flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 ${student.bgColor} rounded-full flex items-center justify-center`}
                  >
                    <span className="text-white font-semibold text-sm">
                      {student.avatar}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">
                      {student.name}
                    </h3>
                    <p className="text-gray-400 text-xs">{student.class}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full text-xs font-medium">
                  Absent
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance History */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Attendance History</h2>
          <p className="text-gray-400 text-sm mb-4">
            Track attendance patterns over time
          </p>

          <div className="bg-gray-900 rounded-xl p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">December 2024</h3>
              <div className="flex space-x-2">
                <button className="text-gray-400 hover:text-white transition-colors">
                  ‹
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  ›
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {calendarDays.map((week, weekIndex) =>
                week.map((day, dayIndex) => (
                  <div key={`${weekIndex}-${dayIndex}`} className="p-2">
                    {day === null ? (
                      <div className="w-8 h-8"></div>
                    ) : weekIndex === 0 ? (
                      <div className="text-gray-400 text-sm font-medium">
                        {day}
                      </div>
                    ) : (
                      <div
                        className={`w-8 h-8 flex items-center justify-center text-sm rounded-lg transition-colors ${
                          day === 15
                            ? "bg-blue-500 text-white"
                            : day === 12 || day === 18 || day === 25
                            ? "bg-red-500/20 text-red-400"
                            : day === 8 || day === 22
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "text-gray-300 hover:bg-gray-800"
                        }`}
                      >
                        {day}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <NavBar />
    </div>
  );
};

export default AttendanceManagement;
