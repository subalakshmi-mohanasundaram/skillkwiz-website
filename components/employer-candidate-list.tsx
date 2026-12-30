"use client";

import { useState } from "react";
import { Search, MapPin, Download, CheckCircle2 } from "lucide-react";

interface Candidate {
  id: number;
  name: string;
  initial: string;
  company: string;
  gender: "male" | "female";
  jobFamily: string;
  skills: string[];
  percentile: number;
  location: string;
  color: string;
}

const candidates: Candidate[] = [
  {
    id: 1,
    name: "Demo Candidate A",
    initial: "A",
    company: "SkillKwiz Verified (Demo)",
    gender: "male",
    jobFamily: "software",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-emerald-600",
  },
  {
    id: 2,
    name: "Demo Candidate B",
    initial: "B",
    company: "SkillKwiz Verified (Demo)",
    gender: "female",
    jobFamily: "software",
    skills: ["C#", "Java", "SQL"],
    percentile: 88,
    location: "Bangalore",
    color: "bg-amber-600",
  },
  {
    id: 3,
    name: "Demo Candidate C",
    initial: "C",
    company: "SkillKwiz Verified (Demo)",
    gender: "male",
    jobFamily: "data",
    skills: ["Python", "SQL"],
    percentile: 81,
    location: "Hyderabad",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Demo Candidate D",
    initial: "D",
    company: "SkillKwiz Verified (Demo)",
    gender: "female",
    jobFamily: "software",
    skills: ["Java", "SQL", "Python"],
    percentile: 90,
    location: "Chennai",
    color: "bg-blue-700",
  },
];

const allSkills = ["C#", "Java", "SQL", "Python"];

export default function EmployerCandidateList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [selectedGenders, setSelectedGenders] = useState<string[]>([
    "male",
    "female",
  ]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [downloadedCandidate, setDownloadedCandidate] = useState<string | null>(
    null
  );

  const toggleGender = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleClear = () => {
    setSearchQuery("");
    setLocationQuery("");
    setJobFamily("");
    setSelectedGenders(["male", "female"]);
    setSelectedSkills([]);
  };

  const handleDownloadReport = (candidate: Candidate) => {
    const link = document.createElement("a");
    link.href = "/downloads/sample-candidate-report.pdf";
    link.download = `SkillKwiz-Sample-Candidate-Report-${candidate.initial}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadedCandidate(candidate.name);
    setTimeout(() => setDownloadedCandidate(null), 4000);
  };

  const filteredCandidates = candidates.filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q));
    const matchesLocation =
      !locationQuery.trim() ||
      c.location.toLowerCase().includes(locationQuery.trim().toLowerCase());
    const matchesJobFamily = !jobFamily || c.jobFamily === jobFamily;
    const matchesGender =
      selectedGenders.length === 0 || selectedGenders.includes(c.gender);
    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.some((skill) => c.skills.includes(skill));

    return (
      matchesQuery &&
      matchesLocation &&
      matchesJobFamily &&
      matchesGender &&
      matchesSkills
    );
  });

  return (
    <div className="text-white">
      {/* Demo Download Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 bg-white/10 rounded-xl px-4 py-3 border border-white/15">
        <span className="text-xs sm:text-sm text-blue-100">
          Synthetic demo candidates — click <strong>View Report</strong> to
          download a sample PDF.
        </span>
        <div className="flex flex-wrap gap-3">
          <a
            href="/downloads/sample-assessment-report.pdf"
            download
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#48caed] hover:text-white hover:underline"
          >
            <Download className="w-4 h-4" /> Overview PDF
          </a>
          <a
            href="/downloads/sample-assessment-details.csv"
            download
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#48caed] hover:text-white hover:underline"
          >
            <Download className="w-4 h-4" /> Details CSV
          </a>
        </div>
      </div>

      {/* Download Toast */}
      {downloadedCandidate && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-4 py-2.5 text-sm text-emerald-100">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>
            Downloading sample PDF report for <strong>{downloadedCandidate}</strong>{" "}
            (demo skill scores).
          </span>
        </div>
      )}

      {/* Search Bar (Responsive) */}
      <div className="bg-[#1a2b4a] rounded-xl overflow-hidden mb-5 border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-slate-600/60">
            <Search className="w-4 h-4 mr-2 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Name or Skill (e.g. SQL)"
              className="bg-transparent w-full focus:outline-none text-sm text-white placeholder-slate-400"
            />
          </div>
          <div className="md:col-span-3 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-slate-600/60">
            <MapPin className="w-4 h-4 mr-2 text-slate-400 shrink-0" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full focus:outline-none text-sm text-white placeholder-slate-400"
            />
          </div>
          <div className="md:col-span-3 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-slate-600/60">
            <select
              value={jobFamily}
              onChange={(e) => setJobFamily(e.target.value)}
              className="w-full bg-transparent focus:outline-none text-sm text-white cursor-pointer"
            >
              <option value="" className="text-slate-900">
                All Job Families
              </option>
              <option value="software" className="text-slate-900">
                Software Development
              </option>
              <option value="data" className="text-slate-900">
                Data Science
              </option>
            </select>
          </div>
          <div className="md:col-span-2 flex items-center justify-between md:justify-center gap-2 px-4 py-2.5">
            <button
              type="button"
              onClick={handleClear}
              className="text-sm text-slate-300 hover:text-white"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Filters + List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Filter Sidebar */}
        <div className="lg:col-span-3">
          <div className="bg-[#2d4a8a] rounded-xl overflow-hidden border border-white/10">
            <div className="bg-[#233c72] px-4 py-3 text-base font-semibold">
              Filter
            </div>

            <div className="border-t border-white/15 p-4">
              <h3 className="text-sm font-semibold mb-2.5">Gender</h3>
              <div className="flex lg:flex-col gap-4 lg:gap-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 rounded"
                  />
                  Male
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 rounded"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="border-t border-white/15 p-4">
              <h3 className="text-sm font-semibold mb-2.5">Skills</h3>
              <div className="flex flex-wrap lg:flex-col gap-3 lg:gap-2 text-sm">
                {allSkills.map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 rounded"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate Cards */}
        <div className="lg:col-span-9 space-y-3.5">
          {filteredCandidates.length === 0 ? (
            <div className="bg-white/10 rounded-xl p-8 text-center text-blue-100 border border-white/10">
              No demo candidates match the selected filters.{" "}
              <button
                type="button"
                onClick={handleClear}
                className="text-[#48caed] underline font-medium"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#3b579d]/90 border border-white/15 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#4260ab]/95 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold shrink-0 shadow`}
                  >
                    {candidate.initial}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-snug">
                      {candidate.name}
                    </h3>
                    <p className="text-xs text-blue-200">{candidate.company}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs sm:text-sm text-blue-50">
                      <span>Skills: {candidate.skills.join(", ")}</span>
                      <span className="hidden sm:inline text-blue-300/60">
                        |
                      </span>
                      <span>Percentile Score: {candidate.percentile}</span>
                      <span className="hidden sm:inline text-blue-300/60">
                        |
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#48caed]" />
                        {candidate.location}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownloadReport(candidate)}
                  className="inline-flex items-center justify-center gap-2 bg-[#00bcd4] hover:bg-[#00a5bb] text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow transition-colors shrink-0"
                >
                  <Download className="w-4 h-4" />
                  View Report
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
