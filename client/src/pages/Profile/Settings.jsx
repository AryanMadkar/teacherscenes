import React, { useState } from "react";
import {
  FiUser,
  FiMoon,
  FiBell,
  FiDatabase,
  FiShield,
  FiGlobe,
  FiHelpCircle,
  FiLogOut,
  FiEdit,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCamera,
  FiLock,
  FiEye,
  FiVolumeX,
} from "react-icons/fi";

const Settings = () => {
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    dataSync: true,
    autoBackup: false,
    soundEffects: true,
    locationServices: false,
    biometric: true,
    twoFactor: false,
  });

  const toggleSetting = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const userInfo = {
    name: "Shraddha Karande",
    username: "@shraddha01",
    email: "shraddha.karande@email.com",
    phone: "+91 98765 43210",
    location: "Mumbai, Maharashtra",
  };

  const settingsGroups = [
    {
      title: "App Settings",
      settings: [
        {
          key: "darkMode",
          icon: FiMoon,
          title: "Dark Mode",
          description: "Change to darker theme for the app",
          hasToggle: true,
        },
        {
          key: "notifications",
          icon: FiBell,
          title: "Notifications",
          description: "Enable push notifications",
          hasToggle: true,
        },
        {
          key: "dataSync",
          icon: FiDatabase,
          title: "Data Sync",
          description: "Sync your data across devices",
          hasToggle: true,
        },
        {
          key: "soundEffects",
          icon: FiVolumeX,
          title: "Sound Effects",
          description: "Enable app sound effects",
          hasToggle: true,
        },
      ],
    },
    {
      title: "Privacy & Security",
      settings: [
        {
          key: "biometric",
          icon: FiShield,
          title: "Biometric Lock",
          description: "Use fingerprint or face ID",
          hasToggle: true,
        },
        {
          key: "twoFactor",
          icon: FiLock,
          title: "Two-Factor Authentication",
          description: "Add extra security to your account",
          hasToggle: true,
        },
        {
          key: "locationServices",
          icon: FiMapPin,
          title: "Location Services",
          description: "Allow location access for features",
          hasToggle: true,
        },
      ],
    },
    {
      title: "Support",
      settings: [
        {
          key: "help",
          icon: FiHelpCircle,
          title: "Help Center",
          description: "Get help and support",
          hasToggle: false,
        },
        {
          key: "privacy",
          icon: FiEye,
          title: "Privacy Policy",
          description: "Read our privacy policy",
          hasToggle: false,
        },
      ],
    },
  ];

  const ToggleSwitch = ({ isOn, onToggle }) => (
    <button
      onClick={onToggle}
      className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
        isOn ? "bg-blue-600" : "bg-gray-600"
      }`}
    >
      <div
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
          isOn ? "translate-x-7" : "translate-x-1"
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="px-6 py-8">
        <h1 className="text-3xl font-bold mb-2">Profile & Settings</h1>
      </div>

      {/* Profile Card */}
      <div className="px-6 mb-8">
        <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-3xl p-8 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full -translate-y-16 translate-x-16"></div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <FiUser className="w-10 h-10 text-white" />
                  </div>
                  <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                    <FiCamera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">{userInfo.name}</h2>
                  <p className="text-blue-400 text-lg">{userInfo.username}</p>
                </div>
              </div>
              <button className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center hover:bg-gray-600 transition-colors">
                <FiEdit className="w-5 h-5" />
              </button>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <FiMail className="w-4 h-4" />
                <span className="text-sm">{userInfo.email}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <FiPhone className="w-4 h-4" />
                <span className="text-sm">{userInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <FiMapPin className="w-4 h-4" />
                <span className="text-sm">{userInfo.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Groups */}
      <div className="px-6 space-y-8">
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="bg-gray-800 rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <div className="w-2 h-6 bg-blue-500 rounded-full mr-3"></div>
              {group.title}
            </h3>

            <div className="space-y-6">
              {group.settings.map((setting, settingIndex) => (
                <div
                  key={setting.key}
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center group-hover:bg-gray-600 transition-colors">
                      <setting.icon className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{setting.title}</p>
                      <p className="text-sm text-gray-400">
                        {setting.description}
                      </p>
                    </div>
                  </div>

                  {setting.hasToggle ? (
                    <ToggleSwitch
                      isOn={settings[setting.key]}
                      onToggle={() => toggleSetting(setting.key)}
                    />
                  ) : (
                    <button className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-600 transition-colors group-hover:bg-blue-600">
                      <FiGlobe className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <div className="bg-gray-800 rounded-3xl p-8">
          <button className="w-full flex items-center justify-center space-x-3 bg-red-600 hover:bg-red-700 transition-colors rounded-2xl p-4 group">
            <FiLogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-lg">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Bottom spacing */}
      <div className="h-8"></div>
    </div>
  );
};

export default Settings;
