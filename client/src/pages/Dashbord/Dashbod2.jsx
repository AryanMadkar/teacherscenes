import React from "react";
import { User, Calendar, Clock, Book, Code, Utensils } from "lucide-react";

const DashboardPage = () => {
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
      <div className="flex justify-between items-center px-4 py-4">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <User size={20} />
        </div>
      </div>

      {/* Greeting */}
      <div className="px-4 mb-6">
        <p className="text-gray-400 text-sm">Hello, Vaidehi</p>
      </div>

      {/* Today's Schedule */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">Today's Schedule</h2>
          <Calendar size={20} className="text-gray-400" />
        </div>

        {/* Schedule Items */}
        <div className="space-y-3">
          {/* Calculus I */}
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="text-gray-400 text-sm">08:30</div>
                <div>
                  <h3 className="font-medium">Calculus I</h3>
                  <p className="text-gray-400 text-sm">Mathematics</p>
                </div>
              </div>
              <span className="bg-blue-600 text-xs px-2 py-1 rounded">
                Room
              </span>
            </div>
          </div>

          {/* Free Period */}
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-gray-400 text-sm">10:00</div>
                <div>
                  <h3 className="font-medium text-blue-400">Free Period</h3>
                  <p className="text-gray-400 text-sm">
                    Library - Study Zone C
                  </p>
                </div>
              </div>
              <span className="bg-green-600 text-xs px-2 py-1 rounded">
                Free Period
              </span>
            </div>
          </div>

          {/* Computer Programming */}
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="text-gray-400 text-sm">11:30</div>
              <div>
                <h3 className="font-medium">Computer Programming</h3>
                <p className="text-gray-400 text-sm">Computer Science</p>
              </div>
            </div>
          </div>

          {/* Lunch Break */}
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-gray-400 text-sm">12:30</div>
                <div>
                  <h3 className="font-medium">Lunch Break</h3>
                  <p className="text-gray-400 text-sm">Cafeteria</p>
                </div>
              </div>
              <span className="bg-green-600 text-xs px-2 py-1 rounded">
                Free Period
              </span>
            </div>
          </div>

          {/* Introduction to Programming */}
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="text-gray-400 text-sm">13:30</div>
              <div>
                <h3 className="font-medium">Introduction to Programming</h3>
                <p className="text-gray-400 text-sm">Computer Science</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700">
        <div className="flex justify-around py-3">
          <div className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 bg-blue-600 rounded"></div>
            <span className="text-xs text-blue-400">Dashboard</span>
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

export default DashboardPage;
