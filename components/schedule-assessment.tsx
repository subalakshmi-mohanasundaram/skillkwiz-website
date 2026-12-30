"use client";

import type React from "react";
import { useState } from "react";
import { Info, Calendar, Clock, ChevronDown } from "lucide-react";
import SuccessMessage from "@/components/success-message";

const employers = [
  {
    id: "microsoft",
    name: "Microsoft",
    skills: "C#, SQL Server, Web2.0, and React",
  },
  {
    id: "google",
    name: "Google",
    skills: "Python, Data Structures, System Design, and Cloud",
  },
  {
    id: "amazon",
    name: "Amazon",
    skills: "Java, AWS Fundamentals, SQL, and Problem Solving",
  },
  {
    id: "meta",
    name: "Meta",
    skills: "JavaScript, React, GraphQL, and Frontend Architecture",
  },
];

export default function ScheduleAssessment() {
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("560041");
  const [centre, setCentre] = useState("Jayanagar Secure Center - Bangalore");
  const [date, setDate] = useState("2026-12-28");
  const [time, setTime] = useState("10:30");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const activeEmployer =
    employers.find((e) => e.id === selectedCompanyId) ?? employers[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-1">
        Schedule Assessment
      </h1>
      <p className="text-center text-sm text-blue-100 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <p className="text-center text-sm sm:text-base text-blue-50 max-w-2xl mx-auto">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below. You can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {employers.map((emp) => {
            const isSelected = emp.id === selectedCompanyId;
            return (
              <button
                type="button"
                key={emp.id}
                onClick={() => setSelectedCompanyId(emp.id)}
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-[#1e293b] border-2 border-emerald-400 text-white shadow-md"
                    : "bg-[#1e293b]/70 border border-white/15 text-blue-100 hover:bg-[#1e293b]"
                }`}
              >
                <span
                  className={`w-3 h-3 rounded-full shrink-0 ${
                    isSelected ? "bg-emerald-400" : "bg-slate-500"
                  }`}
                />
                {emp.name}
              </button>
            );
          })}
        </div>

        {/* Dynamic Info Box */}
        <div className="bg-[#00418d]/80 border border-[#48caed]/40 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#48caed] shrink-0 mt-0.5" />
          <p className="text-sm text-blue-50">
            <strong className="text-white">{activeEmployer.name}</strong> has
            authorized you to take an assessment for{" "}
            <strong className="text-white">{activeEmployer.skills}</strong>.
          </p>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1.5">Select Country</label>
            <div className="relative">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              >
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1.5">Select Zip Code</label>
            <div className="relative">
              <select
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              >
                <option value="560041">560041 (Jayanagar, Bangalore)</option>
                <option value="110001">110001 (Connaught Place, Delhi)</option>
                <option value="400001">400001 (Fort, Mumbai)</option>
                <option value="500081">500081 (HITEC City, Hyderabad)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1.5">Select Testing Centre</label>
          <div className="relative">
            <select
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            >
              <option>Jayanagar Secure Center - Bangalore</option>
              <option>Whitefield Tech Center - Bangalore</option>
              <option>HITEC Secure Hub - Hyderabad</option>
              <option>Central Testing Facility - Mumbai</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1.5">Select a Date</label>
            <div className="relative">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              />
              <Calendar className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:block" />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1.5">Select Time</label>
            <div className="relative">
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              />
              <Clock className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:block" />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-14 py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 shadow-md"
          >
            Confirm Slot
          </button>
        </div>
      </form>

      {showSuccessModal && (
        <SuccessMessage
          title="Assessment Scheduled!"
          message={`Your ${activeEmployer.name} skill assessment slot is confirmed for ${date} at ${time} (${centre}).`}
          buttonText="Continue"
          onContinue={() => setShowSuccessModal(false)}
          demoNote="Frontend demo only — no real booking was created."
        />
      )}
    </div>
  );
}
