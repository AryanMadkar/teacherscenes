import React, { useState } from "react";
import {
  Search,
  ArrowUpDown,
  Filter,
  Clock,
  Calendar,
  User,
  Book,
  BarChart3,
  ChevronRight,
} from "lucide-react";

const TasksAssignmentsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const tasks = [
    {
      id: 1,
      title: "Complete Mobile App Design for Dashboard",
      status: "Pending",
      dueDate: "2024-06-30",
      priority: "High",
      statusColor: "bg-orange-600",
      type: "Project",
    },
    {
      id: 2,
      title: "Review Chapter 5 on Data Structures",
      status: "Pending",
      dueDate: "2024-06-30",
      priority: "Medium",
      statusColor: "bg-orange-600",
      type: "Reading",
    },
    {
      id: 3,
      title: "Prepare Presentation for Digital Alpha",
      status: "Pending",
      dueDate: "2024-06-30",
      priority: "Medium",
      statusColor: "bg-orange-600",
      type: "Presentation",
    },
    {
      id: 4,
      title: "Submit Chemistry Lab Report",
      status: "Completed",
      dueDate: "2024-06-25",
      priority: "High",
      statusColor: "bg-green-600",
      type: "Report",
    },
  ];

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        <h1 className="text-xl font-semibold">Tasks & Assignments</h1>
      </div>

      {/* Search Bar */}
      <div className="px-4 mb-4">
        <div className="relative">
          <Search
            size={20}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Filter and Sort Buttons */}
      <div className="px-4 mb-6">
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg">
            <ArrowUpDown size={16} />
            <span className="text-sm">Sort by</span>
          </button>
          <button className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg">
            <Filter size={16} />
            <span className="text-sm">Filter</span>
          </button>
        </div>
      </div>

      {/* Tasks List */}
      <div className="px-4 mb-8">
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div key={task.id} className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-white mb-2">{task.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>Due: {task.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                      <span>Priority: {task.priority}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`${task.statusColor} text-xs px-3 py-1 rounded-full font-medium`}
                  >
                    {task.status}
                  </span>
                  <ChevronRight size={16} className="text-gray-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empty State (shown when no tasks match search) */}
      {filteredTasks.length === 0 && searchQuery && (
        <div className="px-4 py-8 text-center">
          <p className="text-gray-400">
            No tasks found matching "{searchQuery}"
          </p>
        </div>
      )}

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
            <Book size={24} className="text-blue-400" />
            <span className="text-xs text-blue-400">Tasks</span>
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

export default TasksAssignmentsPage;
