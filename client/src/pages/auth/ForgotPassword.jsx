// ForgotPassword.jsx
import React from "react";
import { FaCrown, FaEnvelope } from "react-icons/fa";

export default function ForgotPassword() {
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
          Reset <span className="text-blue-400">Password</span>
        </h1>

        <form
          className="space-y-4 mt-4"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-neutral-900/70 border border-neutral-800 rounded-md pl-10 pr-3 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 transition rounded-md py-3 text-sm font-semibold"
          >
            Send reset link
          </button>

          <p className="text-center text-sm text-neutral-400">
            Remember the password?{" "}
            <a className="text-blue-400 hover:underline" href="#">
              Back to Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
