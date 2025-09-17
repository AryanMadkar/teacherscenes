import React from "react";
import { BarChart, Calendar, User, Book, TrendingUp } from "lucide-react";

const ReportsAnalyticsPage = () => {
  const chartData = [
    { month: "January", completed: 25, pending: 8 },
    { month: "February", completed: 22, pending: 12 },
    { month: "March", completed: 30, pending: 5 },
    { month: "April", completed: 18, pending: 15 },
    { month: "May", completed: 28, pending: 7 },
    { month: "June", completed: 32, pending: 3 },
  ];

  const topPerformers = [
    { name: "Asha", id: "JDEC001", grade: "Excellent", avatar: "A" },
    { name: "Rohan Patel", id: "JDEC002", grade: "Excellent", avatar: "R" },
    { name: "Priya Singh", id: "JDEC006", grade: "Good", avatar: "P" },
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
      <div className="px-4 py-4">
        <h1 className="text-xl font-semibold">Reports & Analytics</h1>
      </div>

      {/* Overview Section */}
      <div className="px-4 mb-6">
        <h2 className="text-sm text-gray-400 mb-2">COURSE PERFORMANCE</h2>
        <p className="text-sm text-gray-300">
          Overview of completed and pending tasks by category.
        </p>
      </div>

      {/* Chart Section */}
      <div className="px-4 mb-8">
        <div className="bg-gray-800 rounded-lg p-4">
          {/* Chart Container */}
          <div className="relative h-48 mb-4">
            <div className="flex items-end justify-between h-full px-4">
              {chartData.map((data, index) => {
                const maxValue = Math.max(
                  ...chartData.map((d) => d.completed + d.pending)
                );
                const completedHeight = (data.completed / maxValue) * 100;
                const pendingHeight = (data.pending / maxValue) * 100;

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-1 flex-1"
                  >
                    <div className="flex flex-col items-center w-8 relative">
                      {/* Completed bar */}
                      <div
                        className="w-6 bg-blue-500 rounded-t"
                        style={{ height: `${completedHeight * 1.5}px` }}
                      ></div>
                      {/* Pending bar */}
                      <div
                        className="w-6 bg-green-500 rounded-b"
                        style={{ height: `${pendingHeight * 1.5}px` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-400 mt-2 transform -rotate-45 origin-center">
                      {data.month.slice(0, 3)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400">
              <span>40</span>
              <span>30</span>
              <span>20</span>
              <span>10</span>
              <span>0</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-xs text-gray-300">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs text-gray-300">Pending</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers Section */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-medium mb-1">Top Performers</h2>
        <p className="text-sm text-gray-400 mb-4">
          Students with the highest academic performance
        </p>

        <div className="space-y-3">
          {topPerformers.map((student, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                  {student.avatar}
                </div>
                <div>
                  <h3 className="font-medium text-sm">{student.name}</h3>
                  <p className="text-gray-400 text-xs">{student.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">Status</span>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    student.grade === "Excellent"
                      ? "bg-blue-600"
                      : "bg-green-600"
                  }`}
                >
                  {student.grade}
                </span>
              </div>
            </div>
          ))}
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
            <BarChart size={24} className="text-blue-400" />
            <span className="text-xs text-blue-400">Reports</span>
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

export default ReportsAnalyticsPage;
