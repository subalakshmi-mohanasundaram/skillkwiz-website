"use client";

import type React from "react";
import { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
  onBackToLogin?: () => void;
}

export default function EmployerRegistration({
  onSubmit,
  onBackToLogin,
}: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [authorized, setAuthorized] = useState<"yes" | "no" | null>(null);
  const [authDetails, setAuthDetails] = useState("");
  const [department, setDepartment] = useState("Human Resources");

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setEmailOtp("");
    setPhoneOtp("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setAuthorized(null);
    setAuthDetails("");
    setDepartment("Human Resources");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">
        Employer Registration
      </h1>
      <p className="text-center text-sm text-blue-100 mb-6">
        Register your organization to request candidate assessments and view verified reports.
      </p>

      <form onSubmit={handleFormSubmit} className="space-y-5">
        {/* Name Fields */}
        <div>
          <label className="block text-sm mb-1.5">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              required
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              required
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
          </div>
        </div>

        {/* Company Field */}
        <div>
          <label className="block text-sm mb-1.5">Company</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter Company Name"
            required
            className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
          />
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm mb-1.5">Email</label>
          <div className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              required
              className="flex-1 bg-[#1e293b]/90 border border-white/15 rounded-l-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
            <button
              type="button"
              className="bg-[#00418d] border border-l-0 border-white/15 rounded-r-lg px-4 py-2.5 text-sm font-medium text-white hover:bg-[#042578] transition-colors shrink-0"
              onClick={() => setEmailOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {emailOtpSent && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={emailOtp}
                onChange={(e) => setEmailOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-36 bg-[#1e293b]/90 border border-white/15 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              />
              <span className="inline-flex items-center gap-1 text-xs text-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" /> Demo OTP sent (enter any code)
              </span>
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block text-sm mb-1.5">Phone</label>
          <div className="flex">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              required
              className="flex-1 bg-[#1e293b]/90 border border-white/15 rounded-l-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
            <button
              type="button"
              className="bg-[#00418d] border border-l-0 border-white/15 rounded-r-lg px-4 py-2.5 text-sm font-medium text-white hover:bg-[#042578] transition-colors shrink-0"
              onClick={() => setPhoneOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {phoneOtpSent && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={phoneOtp}
                onChange={(e) => setPhoneOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-36 bg-[#1e293b]/90 border border-white/15 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              />
              <span className="inline-flex items-center gap-1 text-xs text-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" /> Demo OTP sent (enter any code)
              </span>
            </div>
          )}
        </div>

        {/* Authorization */}
        <div>
          <label className="block text-sm mb-2">
            Are you Authorized to Pay ?
          </label>
          <div className="flex items-center space-x-6 mb-3">
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="radio"
                name="authorized"
                onChange={() => setAuthorized("yes")}
                checked={authorized === "yes"}
              />
              Yes
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="radio"
                name="authorized"
                onChange={() => setAuthorized("no")}
                checked={authorized === "no"}
              />
              No
            </label>
          </div>
          {authorized === "yes" && (
            <input
              type="text"
              value={authDetails}
              onChange={(e) => setAuthDetails(e.target.value)}
              placeholder="Authorization Details"
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
          )}
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm mb-1.5">Department</label>
          <div className="relative">
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            >
              <option>Human Resources</option>
              <option>Engineering</option>
              <option>Marketing</option>
              <option>Sales</option>
              <option>Finance</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <button
            type="submit"
            className="px-10 py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 shadow-md"
          >
            Submit Registration
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-8 py-2.5 rounded-lg bg-[#1e293b] border border-white/15 text-white hover:bg-slate-700 font-medium"
          >
            Reset
          </button>
        </div>

        {onBackToLogin && (
          <div className="text-center pt-3 border-t border-white/15">
            <p className="text-sm text-blue-100">
              Already have an account?{" "}
              <button
                type="button"
                onClick={onBackToLogin}
                className="text-[#ff9d00] hover:underline font-semibold"
              >
                Login here
              </button>
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
