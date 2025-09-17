// Signup.jsx
import React from "react";
import {
  FaCrown,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaVenusMars,
  FaLock,
} from "react-icons/fa";

export default function Signup() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center gap-2 mb-8">
          <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-600/10 text-blue-400">
            <FaCrown className="text-2xl" />
            <span className="absolute -bottom-2 text-xs tracking-widest text-blue-400">{`{DD}`}</span>
          </div>
          <p className="text-xl font-semibold text-blue-300">DebugDivas</p>
        </div>

        <h1 className="text-2xl font-semibold mb-1">
          Create <span className="text-blue-400">Account</span>
        </h1>

        <form
          className="space-y-4 mt-4"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="number"
              min="0"
              placeholder="Age"
              className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <FaVenusMars className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <select
              className="appearance-none w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-8 py-3 text-sm text-neutral-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              defaultValue=""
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

          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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
