"use client";

import type React from "react";
import { useState } from "react";
import { Upload, X, Plus, Download, ChevronDown } from "lucide-react";
import SuccessMessage from "@/components/success-message";

const availableSkills = [
  "C++",
  "Python",
  "C#",
  "Java",
  "SQL",
  "React",
  "TypeScript",
  "Node.js",
];

export default function EmployerAssessmentRequest() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState<string | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setResumeName(null);
    setSelectedSkills(["C++", "Python"]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
  };

  const candidateLabel =
    [firstName, lastName].filter(Boolean).join(" ") || "the candidate";

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-1">
        Employer Skill Assessment Request
      </h1>
      <p className="text-center text-sm text-blue-100 mb-5">
        Submit a candidate assessment request or preview sample report outputs.
      </p>

      {/* Blue Sample Download Links */}
      <div className="flex flex-wrap justify-center gap-4 mb-6 bg-white/10 rounded-xl px-4 py-3 border border-white/15">
        <a
          href="/downloads/sample-assessment-report.pdf"
          download
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#48caed] hover:text-white hover:underline transition-colors"
        >
          <Download className="w-4 h-4" /> Sample Assessment Report (PDF)
        </a>
        <a
          href="/downloads/sample-assessment-details.csv"
          download
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#48caed] hover:text-white hover:underline transition-colors"
        >
          <Download className="w-4 h-4" /> Sample Assessment Details (CSV)
        </a>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Candidate Name */}
        <div>
          <label className="block text-sm mb-1.5">Candidate Name</label>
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

        {/* Candidate Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1.5">Candidate Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              required
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
          </div>
          <div>
            <label className="block text-sm mb-1.5">Candidate Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              required
              className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
          </div>
        </div>

        {/* Candidate ID */}
        <div>
          <label className="block text-sm mb-1.5">Candidate ID</label>
          <div className="relative">
            <select className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
              <option>PAN Card</option>
              <option>Aadhar Card</option>
              <option>Voter ID</option>
              <option>Passport</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block text-sm mb-1.5">
            Upload Resume <span className="text-red-400">*</span>
          </label>
          <label className="w-full bg-[#1e293b]/90 border border-dashed border-white/30 rounded-lg px-4 py-2.5 text-white hover:bg-[#1e293b] flex items-center cursor-pointer transition-colors">
            <Upload className="w-4 h-4 mr-2 text-[#48caed] shrink-0" />
            <span className="text-sm truncate">
              {resumeName ?? "Upload Candidate Resume (.pdf, .doc, .docx)"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setResumeName(e.target.files?.[0]?.name ?? null)
              }
            />
          </label>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm mb-1.5">Skills</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div className="relative">
              <select className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
                <option>Job Family</option>
                <option>IT</option>
                <option>Accounting</option>
                <option>Finance</option>
                <option>Law</option>
                <option>Pharmacy</option>
                <option>Architecture</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <div className="relative">
              <select className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
                <option>Skills Family</option>
                <option>Programming Languages</option>
                <option>Frameworks</option>
                <option>Databases</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="bg-[#1e293b]/90 border border-white/15 rounded-lg p-3.5">
            <p className="text-xs text-slate-300 mb-2">
              Click to select or remove skills:
            </p>
            <div className="flex flex-wrap gap-2">
              {availableSkills.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    type="button"
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-white text-[#00418d] font-semibold"
                        : "bg-white/10 text-slate-200 hover:bg-white/20"
                    }`}
                  >
                    {isSelected ? (
                      <X className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cost Unit */}
        <div>
          <label className="block text-sm mb-1.5">Cost Unit</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="relative">
              <select className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <div className="relative">
              <select className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
                <option>Talent Acquisition</option>
                <option>Recruitment</option>
                <option>Staffing</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <div className="relative">
              <select className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
                <option>TA-BU1</option>
                <option>TA-BU2</option>
                <option>TA-BU3</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Credit Cards */}
        <div>
          <label className="block text-sm mb-1.5">Credit Card (Demo)</label>
          <div className="relative">
            <select className="w-full bg-[#1e293b]/90 border border-white/15 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
              <option>ICICI Card (Demo)</option>
              <option>HDFC Card (Demo)</option>
              <option>SBI Card (Demo)</option>
              <option>Axis Card (Demo)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Authorization Text */}
        <p className="text-center text-xs text-blue-100 leading-relaxed max-w-2xl mx-auto">
          I authorize Delos Infosystems Private Limited to debit the credit card
          account stated above for US $40 as payment for conducting the skill
          assessment of specified job candidate. (No real charge occurs in this
          demo.)
        </p>

        {/* Submit / Reset Actions */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="submit"
            className="px-10 py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 shadow-md"
          >
            Submit Assessment Request
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-8 py-2.5 rounded-lg bg-[#1e293b] border border-white/15 text-white hover:bg-slate-700 font-medium"
          >
            Reset
          </button>
        </div>
      </form>

      {/* Thank You Modal Popup */}
      {showSuccessModal && (
        <SuccessMessage
          title="Thank You!"
          message={`Your skill assessment request for ${candidateLabel} (${selectedSkills.join(", ") || "General Skills"}) has been submitted successfully.`}
          buttonText="Done"
          onContinue={() => {
            setShowSuccessModal(false);
            handleReset();
          }}
          onClose={() => setShowSuccessModal(false)}
          demoNote="Frontend demo only — no payment was charged and no request was sent to a backend server."
        />
      )}
    </div>
  );
}
