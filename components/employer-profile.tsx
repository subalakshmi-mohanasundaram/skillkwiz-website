"use client";

import { useState } from "react";
import { Edit, Check } from "lucide-react";
import Image from "next/image";

export default function EmployerProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Robert Jane (Demo)");
  const [company, setCompany] = useState("Example Enterprise Corp");
  const [department, setDepartment] = useState("Human Resources");
  const [contact, setContact] = useState("+91-9000000000");

  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-white/10 rounded-xl p-6 border border-white/15">
        <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-slate-200 flex-shrink-0 border-4 border-white/30">
          <Image
            src="/images/homepage/5.png"
            alt="Employer profile avatar (Demo)"
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 w-full text-center md:text-left">
          <div className="flex justify-between items-start gap-4 mb-2">
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#1e293b]/90 border border-white/25 rounded-lg px-3 py-1.5 text-2xl font-bold text-white"
              />
            ) : (
              <h1 className="text-2xl sm:text-3xl font-bold">{name}</h1>
            )}
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              aria-label={isEditing ? "Save profile" : "Edit profile"}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-sm font-medium transition-colors"
            >
              {isEditing ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" /> Save
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4" /> Edit
                </>
              )}
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-3 mt-3">
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company"
                className="w-full bg-[#1e293b]/90 border border-white/25 rounded-lg px-3 py-2 text-white"
              />
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Department"
                className="w-full bg-[#1e293b]/90 border border-white/25 rounded-lg px-3 py-2 text-white"
              />
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Contact Number"
                className="w-full bg-[#1e293b]/90 border border-white/25 rounded-lg px-3 py-2 text-white"
              />
            </div>
          ) : (
            <>
              <h2 className="text-xl text-[#48caed] font-medium mb-4">
                {company}
              </h2>
              <div className="space-y-1.5 text-sm sm:text-base text-blue-100">
                <p>
                  <span className="font-semibold text-white">Department: </span>
                  {department}
                </p>
                <p>
                  <span className="font-semibold text-white">Contact No: </span>
                  {contact}
                </p>
              </div>
              <p className="mt-4 text-xs text-blue-200/80">
                Synthetic demonstration profile — no real account data.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
