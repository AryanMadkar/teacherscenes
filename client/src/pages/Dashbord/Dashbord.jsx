import React from "react";
import {
  FiUser,
  FiEye,
  FiEdit3,
  FiTrendingUp,
  FiClock,
  FiBookOpen,
  FiAward,
  FiTarget,
  FiActivity,
} from "react-icons/fi";

const Dashboard = () => {
  const quickActions = [
    {
      id: 1,
      title: "View Students",
      icon: FiEye,
      bgColor: "bg-blue-600 hover:bg-blue-700",
      description: "View all enrolled students",
    },
    {
      id: 2,
      title: "Generate Report",
      icon: FiEdit3,
      bgColor: "bg-gray-700 hover:bg-gray-600",
      description: "Create attendance reports",
    },
  ];

  const statsCards = [
    {
      title: "Active Students",
      value: "245",
      change: "+12%",
      icon: FiUser,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
    },
    {
      title: "Completed Tasks",
      value: "89",
      change: "+5%",
      icon: FiTarget,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
    },
    {
      title: "Study Hours",
      value: "1,240",
      change: "+18%",
      icon: FiClock,
      color: "text-purple-400",
      bgColor: "bg-purple-500/20",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "New student enrolled",
      user: "John Smith",
      time: "2 minutes ago",
      type: "enrollment",
    },
    {
      id: 2,
      action: "Assignment submitted",
      user: "Sarah Johnson",
      time: "5 minutes ago",
      type: "submission",
    },
    {
      id: 3,
      action: "Grade updated",
      user: "Mike Wilson",
      time: "10 minutes ago",
      type: "grade",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Team Dashboard</p>
      </div>

      {/* Main Stats Card */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-3xl p-8 mb-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full translate-y-12 -translate-x-12"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-gray-400 text-sm mb-2 flex items-center">
                <FiTrendingUp className="w-4 h-4 mr-2" />
                Total Students
              </p>
              <p className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                70
              </p>
            </div>
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <FiUser className="w-10 h-10 text-white" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-700/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Avg. Attendance</p>
                  <p className="text-2xl font-bold text-green-400">88.5%</p>
                </div>
                <FiActivity className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <div className="bg-gray-700/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Pending Tasks</p>
                  <p className="text-2xl font-bold text-orange-400">7</p>
                </div>
                <FiBookOpen className="w-6 h-6 text-orange-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-750 transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}
              >
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-green-400 text-sm font-medium">
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-400 text-sm mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800 rounded-3xl p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Quick Actions</h3>
          <FiAward className="w-6 h-6 text-yellow-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.id}
              className={`${action.bgColor} transition-all duration-300 rounded-2xl p-6 flex items-center space-x-4 group hover:scale-105 hover:shadow-lg`}
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <action.icon className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-lg">{action.title}</p>
                <p className="text-sm opacity-80">{action.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-gray-800 rounded-3xl p-8">
        <h3 className="text-xl font-bold mb-6 flex items-center">
          <FiActivity className="w-6 h-6 mr-3 text-blue-400" />
          Recent Activity
        </h3>
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-xl hover:bg-gray-700 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                <FiUser className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{activity.action}</p>
                <p className="text-sm text-gray-400">{activity.user}</p>
              </div>
              <span className="text-xs text-gray-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
