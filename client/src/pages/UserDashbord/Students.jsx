import React, { useState } from "react";
import {
  Search,
  Home,
  Users,
  Calendar,
  BarChart3,
  User,
  ChevronRight,
  Phone,
  Mail,
} from "lucide-react";

const StudentsPage = () => {
  const [activeTab, setActiveTab] = useState("students");

  const students = [
    {
      name: "Krishna",
      grade: "A+ 90%",
      status: "Present",
      avatar: "K",
      bgColor: "bg-purple-500",
    },
    {
      name: "Bob Smith",
      grade: "B+ 85%",
      status: "Present",
      avatar: "BS",
      bgColor: "bg-gray-500",
    },
    {
      name: "Charlie Brown",
      grade: "A- 88%",
      status: "Absent",
      avatar: "CB",
      bgColor: "bg-blue-500",
    },
    {
      name: "Diana Prince",
      grade: "A+ 95%",
      status: "Present",
      avatar: "DP",
      bgColor: "bg-green-500",
    },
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

  return (
    <div className="bg-gray-950 text-white min-h-screen pb-20">
      {/* Header */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Students</h1>
            <p className="text-gray-400 text-sm">Manage your class students</p>
          </div>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold">T</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by name, roll no, etc..."
            className="w-full bg-gray-900 text-white pl-10 pr-4 py-3 rounded-xl border border-gray-800 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-6">
          {["All Students", "Present", "Absent"].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab === "All Students"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Students List */}
      <div className="px-4">
        {students.map((student, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-xl p-4 mb-3 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div
                className={`w-12 h-12 ${student.bgColor} rounded-full flex items-center justify-center`}
              >
                <span className="text-white font-semibold text-sm">
                  {student.avatar}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-white">{student.name}</h3>
                <p className="text-gray-400 text-sm">{student.grade}</p>
                <div className="flex items-center mt-1 space-x-2">
                  <Phone size={12} className="text-gray-500" />
                  <Mail size={12} className="text-gray-500" />
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  student.status === "Present"
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}
              >
                {student.status}
              </span>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </div>
        ))}
      </div>

      <NavBar />
    </div>
  );
};

export default StudentsPage;
