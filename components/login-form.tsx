"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User, Building2 } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  onSwitchToSignup: (userType: "employer" | "employee") => void;
  defaultUserType?: "employer" | "employee";
}

export default function LoginForm({
  onLogin,
  onSwitchToSignup,
  defaultUserType = "employee",
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">(
    defaultUserType
  );
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold text-center mb-1.5">Login</h1>
      <p className="text-center text-blue-100 text-sm mb-6">
        Sign in to access your SkillKwiz account (Frontend Demo)
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
              userType === "employee"
                ? "bg-gradient-to-r from-[#2a8bea] to-[#00418d] text-white ring-2 ring-[#48caed]/60 shadow-md"
                : "bg-white/15 text-blue-100 hover:bg-white/25"
            }`}
          >
            <User className="w-4 h-4" /> Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
              userType === "employer"
                ? "bg-gradient-to-r from-[#2a8bea] to-[#00418d] text-white ring-2 ring-[#48caed]/60 shadow-md"
                : "bg-white/15 text-blue-100 hover:bg-white/25"
            }`}
          >
            <Building2 className="w-4 h-4" /> Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="login-email" className="block text-sm mb-1.5">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-4 h-4 text-slate-400" />
            </div>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="login-password" className="block text-sm mb-1.5">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-4 h-4 text-slate-400" />
            </div>
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg pl-10 pr-10 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-blue-200/80">
            Demo mode: any email &amp; password works
          </span>
          <button
            type="button"
            onClick={() =>
              setNotice(
                "Password reset emails are not sent in this frontend demo."
              )
            }
            className="text-[#48caed] hover:underline font-medium"
          >
            Forgot Password?
          </button>
        </div>

        {notice && (
          <p className="text-xs text-amber-100 bg-amber-500/20 border border-amber-300/30 rounded-md px-3 py-2">
            {notice}
          </p>
        )}

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-95 font-semibold shadow-md transition-opacity"
        >
          Login as {userType === "employer" ? "Employer" : "Employee"}
        </button>

        {/* Sign Up Link */}
        <div className="text-center pt-2 border-t border-white/15">
          <p className="text-sm text-blue-100">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => onSwitchToSignup(userType)}
              className="text-[#ff9d00] hover:underline font-semibold"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
