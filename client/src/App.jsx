import React from "react";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import StudentLogin from "./pages/auth/StudentLogin";
import TeacherAdminLogin from "./pages/auth/TeacherAdminLogin";
import Dashboard from "./pages/Dashbord/Dashbord";
import Settings from "./pages/Profile/Settings";
import Assignments from "./pages/Tests/Assessments";
import StudentsPage from "./pages/UserDashbord/Students";
import AttendanceManagement from "./pages/Attendance/Attendacemanagemtn";
import AttendanceSession from "./pages/Attendance/Attendacesessions";
const App = () => {
  return (
    <div>
      <Signup />
      <ForgotPassword />
      <StudentLogin />
      <TeacherAdminLogin />
      <Dashboard />
      <Settings />
      <Assignments />
      <StudentsPage />
      <AttendanceManagement />
      <AttendanceSession />
    </div>
  );
};

export default App;
