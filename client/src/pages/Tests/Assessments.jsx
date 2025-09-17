import React, { useState } from "react";
import {
  FiEdit,
  FiDatabase,
  FiBook,
  FiGlobe,
  FiBookOpen,
  FiClock,
  FiMapPin,
  FiChevronRight,
  FiCalendar,
  FiUsers,
  FiPlay,
  FiPause,
  FiCheckCircle,
  FiAlertCircle,
  FiFilter,
  FiSearch,
} from "react-icons/fi";

const Assignments = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const assignments = [
    {
      id: 1,
      subject: "Calculus II",
      title: "Advanced Integration Techniques",
      time: "09:00 AM - 11:00 AM",
      room: "Math, Hall 01",
      status: "active",
      students: 24,
      completion: 85,
      dueDate: "Today",
      priority: "high",
    },
    {
      id: 2,
      subject: "Data Structures",
      title: "Binary Trees Implementation",
      time: "11:30 AM - 01:30 PM",
      room: "CS, Hall 04",
      status: "upcoming",
      students: 32,
      completion: 0,
      dueDate: "Tomorrow",
      priority: "medium",
    },
    {
      id: 3,
      subject: "Literary Analysis",
      title: "Shakespeare Character Study",
      time: "02:00 PM - 03:30 PM",
      room: "English, Hall 02",
      status: "completed",
      students: 28,
      completion: 100,
      dueDate: "Yesterday",
      priority: "low",
    },
    {
      id: 4,
      subject: "World History",
      title: "Industrial Revolution Essay",
      time: "04:00 PM - 05:30 PM",
      room: "History, Hall 03",
      status: "upcoming",
      students: 30,
      completion: 45,
      dueDate: "2 days",
      priority: "high",
    },
    {
      id: 5,
      subject: "Introduction to Biology",
      title: "Cell Structure Lab Report",
      time: "06:00 PM - 07:30 PM",
      room: "Science, Lab 01",
      status: "active",
      students: 26,
      completion: 62,
      dueDate: "3 days",
      priority: "medium",
    },
  ];

  const getSubjectIcon = (subject) => {
    if (
      subject.toLowerCase().includes("calculus") ||
      subject.toLowerCase().includes("math")
    ) {
      return FiEdit;
    }
    if (
      subject.toLowerCase().includes("data") ||
      subject.toLowerCase().includes("cs")
    ) {
      return FiDatabase;
    }
    if (
      subject.toLowerCase().includes("literary") ||
      subject.toLowerCase().includes("english")
    ) {
      return FiBook;
    }
    if (subject.toLowerCase().includes("history")) {
      return FiGlobe;
    }
    return FiBookOpen;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return FiPlay;
      case "completed":
        return FiCheckCircle;
      case "upcoming":
        return FiPause;
      default:
        return FiAlertCircle;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-blue-400 bg-blue-500/20";
      case "completed":
        return "text-green-400 bg-green-500/20";
      case "upcoming":
        return "text-yellow-400 bg-yellow-500/20";
      default:
        return "text-gray-400 bg-gray-500/20";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "border-red-500";
      case "medium":
        return "border-yellow-500";
      case "low":
        return "border-green-500";
      default:
        return "border-gray-500";
    }
  };

  const filters = [
    { id: "all", label: "All", count: assignments.length },
    {
      id: "active",
      label: "Active",
      count: assignments.filter((a) => a.status === "active").length,
    },
    {
      id: "upcoming",
      label: "Upcoming",
      count: assignments.filter((a) => a.status === "upcoming").length,
    },
    {
      id: "completed",
      label: "Completed",
      count: assignments.filter((a) => a.status === "completed").length,
    },
  ];

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesFilter =
      selectedFilter === "all" || assignment.status === selectedFilter;
    const matchesSearch =
      assignment.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Assignments</h1>
            <p className="text-gray-400">Manage your class assignments</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gray-700 transition-colors">
              <FiFilter className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors">
              <FiCalendar className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search assignments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-8">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                selectedFilter === filter.id
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`px-2 py-1 rounded-full text-xs font-bold ${
                  selectedFilter === filter.id ? "bg-white/20" : "bg-gray-600"
                }`}
              >
                {filter.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="px-6 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total</p>
                <p className="text-2xl font-bold">{assignments.length}</p>
              </div>
              <FiBookOpen className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="bg-gray-800 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active</p>
                <p className="text-2xl font-bold text-blue-400">
                  {assignments.filter((a) => a.status === "active").length}
                </p>
              </div>
              <FiPlay className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="bg-gray-800 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Completed</p>
                <p className="text-2xl font-bold text-green-400">
                  {assignments.filter((a) => a.status === "completed").length}
                </p>
              </div>
              <FiCheckCircle className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="bg-gray-800 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Students</p>
                <p className="text-2xl font-bold text-purple-400">
                  {assignments.reduce((sum, a) => sum + a.students, 0)}
                </p>
              </div>
              <FiUsers className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Assignments List */}
      <div className="px-6 space-y-4">
        {filteredAssignments.length === 0 ? (
          <div className="text-center py-12">
            <FiBookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No assignments found</p>
          </div>
        ) : (
          filteredAssignments.map((assignment) => {
            const SubjectIcon = getSubjectIcon(assignment.subject);
            const StatusIcon = getStatusIcon(assignment.status);

            return (
              <div
                key={assignment.id}
                className={`bg-gray-800 rounded-3xl p-6 hover:bg-gray-750 transition-all duration-300 cursor-pointer group border-l-4 ${getPriorityColor(
                  assignment.priority
                )} hover:scale-[1.02]`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center text-blue-400 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all">
                      <SubjectIcon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-lg">
                          {assignment.subject}
                        </h3>
                        <div
                          className={`flex items-center space-x-1 px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(
                            assignment.status
                          )}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          <span className="capitalize">
                            {assignment.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-300 font-medium mb-3">
                        {assignment.title}
                      </p>
                      <div className="flex items-center space-x-6 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <FiClock className="w-4 h-4" />
                          <span>{assignment.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FiMapPin className="w-4 h-4" />
                          <span>{assignment.room}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FiUsers className="w-4 h-4" />
                          <span>{assignment.students} students</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-400 mb-1">
                        Due: {assignment.dueDate}
                      </p>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-gray-700 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-500 ${
                              assignment.completion === 100
                                ? "bg-green-500"
                                : assignment.completion > 50
                                ? "bg-blue-500"
                                : "bg-yellow-500"
                            }`}
                            style={{ width: `${assignment.completion}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">
                          {assignment.completion}%
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button className="bg-blue-600 hover:bg-blue-700 transition-colors px-6 py-2 rounded-xl font-medium group-hover:scale-105">
                        Select Class
                      </button>
                      <FiChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>

                {/* Progress Details */}
                {assignment.status === "active" && (
                  <div className="mt-6 p-4 bg-gray-700/50 rounded-2xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                          <FiPlay className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">
                            Currently Active
                          </p>
                          <p className="text-xs text-gray-400">
                            {assignment.students -
                              Math.floor(
                                (assignment.students * assignment.completion) /
                                  100
                              )}{" "}
                            students remaining
                          </p>
                        </div>
                      </div>
                      <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                        View Progress →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-6">
        <button className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300">
          <span className="text-2xl font-bold text-white">+</span>
        </button>
      </div>

      {/* Bottom spacing */}
      <div className="h-24"></div>
    </div>
  );
};

export default Assignments;
