import React, { useState, useEffect } from "react";
import {
  Home,
  Users,
  Calendar,
  BarChart3,
  User,
  ArrowLeft,
  Play,
  Clock,
  CheckCircle2,
} from "lucide-react";

const AttendanceSession = () => {
  const [activeTab, setActiveTab] = useState("calendar");
  const [sessionStarted, setSessionStarted] = useState(false);
  const [timer, setTimer] = useState(0);

  const activeStudents = [
    { name: "Alex Ramirez", id: "Live", avatar: "AR", bgColor: "bg-blue-500" },
    {
      name: "Time Recording",
      time: "15:30:20",
      avatar: "TR",
      bgColor: "bg-green-500",
    },
    {
      name: "Pradeesh Session",
      status: "Connected",
      avatar: "PS",
      bgColor: "bg-purple-500",
    },
  ];

  useEffect(() => {
    let interval;
    if (sessionStarted) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sessionStarted]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartSession = () => {
    setSessionStarted(true);
    setTimer(0);
  };

  const handleEndSession = () => {
    setSessionStarted(false);
    setTimer(0);
  };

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
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-semibold">Attendance Session</h1>
          </div>
        </div>

        {/* Session Status */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-2">Session Status</h2>
          <p className="text-gray-400 text-sm mb-6">
            {sessionStarted
              ? "Live attendance session in progress"
              : "Start a new attendance session to begin tracking student presence"}
          </p>

          {!sessionStarted ? (
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play size={32} className="text-white ml-1" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Start New Attendance Session
              </h3>
              <p className="text-blue-100 text-sm mb-6">
                Begin tracking attendance for your class. Students will be able
                to mark their presence.
              </p>
              <button
                onClick={handleStartSession}
                className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Session
              </button>
            </div>
          ) : (
            <div className="bg-gray-900 rounded-2xl p-6 mb-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                  <CheckCircle2 size={40} className="text-green-400" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-xl font-semibold text-green-400 mb-2">
                  Session Active
                </h3>
                <div className="flex items-center justify-center space-x-2 text-gray-300">
                  <Clock size={16} />
                  <span className="text-lg font-mono">{formatTime(timer)}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl font-medium transition-colors">
                  View Live
                </button>
                <button
                  onClick={handleEndSession}
                  className="flex-1 bg-red-600 hover:bg-red-700 px-4 py-3 rounded-xl font-medium transition-colors"
                >
                  End Session
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Active Session Details */}
        {sessionStarted && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4">
              Active Session Details
            </h2>
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-gray-800 rounded-lg">
                  <div className="text-2xl font-bold text-green-400">24</div>
                  <div className="text-xs text-gray-400">Present</div>
                </div>
                <div className="text-center p-3 bg-gray-800 rounded-lg">
                  <div className="text-2xl font-bold text-red-400">3</div>
                  <div className="text-xs text-gray-400">Absent</div>
                </div>
              </div>

              <div className="space-y-3">
                {activeStudents.map((student, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-800 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 ${student.bgColor} rounded-full flex items-center justify-center relative`}
                      >
                        <span className="text-white font-semibold text-xs">
                          {student.avatar}
                        </span>
                        {student.id === "Live" && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-white text-sm">
                          {student.name}
                        </h3>
                        <p className="text-gray-400 text-xs">
                          {student.id || student.time || student.status}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {student.id === "Live" && (
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      )}
                      <span className="text-xs text-gray-400">
                        {student.id === "Live" ? "LIVE" : "ACTIVE"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-gray-900 hover:bg-gray-800 p-4 rounded-xl text-left transition-colors">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                <Users size={20} className="text-blue-400" />
              </div>
              <h3 className="font-medium mb-1">Manual Entry</h3>
              <p className="text-gray-400 text-xs">Mark attendance manually</p>
            </button>

            <button className="bg-gray-900 hover:bg-gray-800 p-4 rounded-xl text-left transition-colors">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                <BarChart3 size={20} className="text-green-400" />
              </div>
              <h3 className="font-medium mb-1">View Reports</h3>
              <p className="text-gray-400 text-xs">
                Generate attendance reports
              </p>
            </button>

            <button className="bg-gray-900 hover:bg-gray-800 p-4 rounded-xl text-left transition-colors">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-3">
                <Calendar size={20} className="text-purple-400" />
              </div>
              <h3 className="font-medium mb-1">Schedule</h3>
              <p className="text-gray-400 text-xs">View class schedule</p>
            </button>

            <button className="bg-gray-900 hover:bg-gray-800 p-4 rounded-xl text-left transition-colors">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3">
                <Clock size={20} className="text-orange-400" />
              </div>
              <h3 className="font-medium mb-1">History</h3>
              <p className="text-gray-400 text-xs">Past attendance records</p>
            </button>
          </div>
        </div>
      </div>

      <NavBar />
    </div>
  );
};

export default AttendanceSession;
