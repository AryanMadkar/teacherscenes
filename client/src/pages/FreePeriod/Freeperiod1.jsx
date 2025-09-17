import React from 'react';
import { AlertTriangle, Lightbulb, Award, Calendar, User, Book, BarChart3, Play } from 'lucide-react';

const FreePeriodPage = () => {
  const badges = [
    { icon: Award, label: 'Quiz Master', color: 'bg-yellow-500' },
    { icon: BarChart3, label: 'Code Warrior', color: 'bg-blue-500' },
    { icon: Book, label: 'Assignment Pro', color: 'bg-green-500' }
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
        <h1 className="text-xl font-semibold">Free Period</h1>
      </div>

      {/* Alert Section */}
      <div className="px-4 mb-6">
        <div className="bg-blue-600 rounded-lg p-4 flex items-start gap-3">
          <AlertTriangle size={24} className="text-white mt-1" />
          <div className="flex-1">
            <h3 className="font-semibold mb-1">Lecture Cancelled!</h3>
            <p className="text-sm text-blue-100 mb-2">
              Your Data Structures & Algorithms lecture at 10:00 AM - 11:00 AM has been cancelled. Use this time wisely!
            </p>
            <button className="text-sm text-blue-100 underline">
              View details →
            </button>
          </div>
        </div>
      </div>

      {/* Your Suggestions Section */}
      <div className="px-4 mb-8">
        <h2 className="text-lg font-semibold mb-4">Your Suggestions</h2>
        
        <div className="bg-gray-800 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Lightbulb size={16} />
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-1">Python Basics Quiz</h3>
              <p className="text-gray-400 text-sm mb-3">
                Test your fundamental Python knowledge with this quick quiz
              </p>
              <div className="flex items-center justify-between">
                <button className="bg-green-600 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                  <Play size={16} />
                  Programming Start
                </button>
                <div className="text-right">
                  <p className="text-xs text-gray-400">30min</p>
                  <p className="text-xs text-gray-400">Solve 8 problems</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gamification Hub Section */}
      <div className="px-4 mb-8">
        <h2 className="text-lg font-semibold mb-4">Gamification Hub</h2>
        
        <div className="mb-4">
          <h3 className="text-sm font-medium mb-3">Your Badges</h3>
          <div className="flex gap-4">
            {badges.map((badge, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-12 h-12 ${badge.color} rounded-full flex items-center justify-center mb-2`}>
                  <badge.icon size={20} className="text-white" />
                </div>
                <span className="text-xs text-gray-300 text-center">{badge.label}</span>
              </div>
            ))}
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

export default FreePeriodPage;