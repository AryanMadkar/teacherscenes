import React, { useState } from "react";
import {
  FaCrown,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaVenusMars,
  FaIdCard,
  FaBuilding,
  FaChalkboardTeacher,
  FaLock,
} from "react-icons/fa";

export default function SignupSelector() {
  const [role, setRole] = useState("student");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    password: "",
    confirmPassword: "",
    rollNo: "",
    class: "",
    section: "",
    employeeId: "",
    department: "",
    designation: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (role === "student" && !formData.rollNo)
      newErrors.rollNo = "Roll No is required";
    // Add more as needed
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    console.log("Signup data with role:", role, formData); // Replace with API call
    setErrors({});
  };

  const Input = ({ icon: Icon, ...props }) => (
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
      <input
        {...props}
        className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-2 mb-8">
          <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-600/10 text-blue-400">
            <FaCrown className="text-2xl" />
            <span className="absolute -bottom-2 text-xs tracking-widest text-blue-400">
              DD
            </span>
          </div>
          <p className="text-xl font-semibold text-blue-300">DebugDiva</p>
        </div>
        <h1 className="text-2xl font-semibold">
          Create <span className="text-blue-400">Account</span>
        </h1>
        {/* Segmented selector */}
        <div className="relative bg-neutral-800/70 rounded-lg p-1 grid grid-cols-2 gap-1 mt-4 mb-6 overflow-hidden">
          <span
            className={`absolute inset-y-1 left-1 w-1/2 rounded-md bg-blue-600 transition-transform duration-300 ease-out ${
              role === "teacher" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <button
            type="button"
            onClick={() => setRole("student")}
            className={`relative z-10 py-2 rounded-md text-sm transition ${
              role === "student"
                ? "text-white"
                : "text-neutral-300 hover:text-white"
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => setRole("teacher")}
            className={`relative z-10 py-2 rounded-md text-sm transition ${
              role === "teacher"
                ? "text-white"
                : "text-neutral-300 hover:text-white"
            }`}
          >
            Teacher/Admin
          </button>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Common fields */}
          <Input
            icon={FaUser}
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && (
            <p className="text-red-500 text-xs">{errors.fullName}</p>
          )}
          <Input
            icon={FaEnvelope}
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-red-500 text-xs">{errors.email}</p>
          )}
          <Input
            icon={FaPhone}
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          <div className="relative">
            <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="number"
              name="age"
              min="0"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="relative">
            <FaVenusMars className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="appearance-none w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-8 py-3 text-sm text-neutral-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" disabled>
                Gender
              </option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </select>
          </div>
          {/* Role-specific fields */}
          {role === "student" ? (
            <>
              <Input
                icon={FaIdCard}
                type="text"
                name="rollNo"
                placeholder="Roll No / Username"
                value={formData.rollNo}
                onChange={handleChange}
              />
              {errors.rollNo && (
                <p className="text-red-500 text-xs">{errors.rollNo}</p>
              )}
              <Input
                icon={FaBuilding}
                type="text"
                name="class"
                placeholder="Class (e.g., FY, SY, TY)"
                value={formData.class}
                onChange={handleChange}
              />
              <Input
                icon={FaBuilding}
                type="text"
                name="section"
                placeholder="Section / Division"
                value={formData.section}
                onChange={handleChange}
              />
            </>
          ) : (
            <>
              <Input
                icon={FaIdCard}
                type="text"
                name="employeeId"
                placeholder="Employee ID / Username"
                value={formData.employeeId}
                onChange={handleChange}
              />
              <Input
                icon={FaBuilding}
                type="text"
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
              />
              <Input
                icon={FaChalkboardTeacher}
                type="text"
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
              />
            </>
          )}
          {/* Passwords */}
          <Input
            icon={FaLock}
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <p className="text-red-500 text-xs">{errors.password}</p>
          )}
          <Input
            icon={FaLock}
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs">{errors.confirmPassword}</p>
          )}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 transition rounded-md py-3 text-sm font-semibold"
          >
            Sign Up
          </button>
          <p className="text-center text-sm text-neutral-400">
            Already have an account?{" "}
            <a className="text-blue-400 hover:underline" href="#">
              Log In
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
