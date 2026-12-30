"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  Download,
  LogOut,
  User,
  Building2,
} from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

type AuthMode = "login" | "signup";
type UserType = "employer" | "employee";

function ServicesPortal() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");

  // Auth & navigation state
  const [authMode, setAuthMode] = useState<AuthMode>(
    modeParam === "signup" ? "signup" : "login"
  );
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<UserType>("employee");

  // Registration success modal state
  const [registrationSuccessType, setRegistrationSuccessType] =
    useState<UserType | null>(null);

  // Dashboard screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  useEffect(() => {
    if (modeParam === "signup") {
      setIsLoggedIn(false);
      setAuthMode("signup");
    }
  }, [modeParam]);

  const handleLogin = (type: UserType) => {
    setUserType(type);
    setIsLoggedIn(true);
    if (type === "employer") {
      setEmployerScreen("candidates");
    } else {
      setEmployeeScreen("assessment");
    }
  };

  const handleSwitchToSignup = (type: UserType) => {
    setUserType(type);
    setAuthMode("signup");
  };

  const handleSwitchToLogin = () => {
    setAuthMode("login");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthMode("login");
    setRegistrationSuccessType(null);
  };

  const handleContinueAfterRegistration = () => {
    const type = registrationSuccessType;
    setRegistrationSuccessType(null);
    if (!type) return;
    setUserType(type);
    setIsLoggedIn(true);
    if (type === "employer") {
      setEmployerScreen("profile");
    } else {
      setEmployeeScreen("assessment");
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#050e2d] relative overflow-x-hidden py-8 md:py-10">
      {/* Real Existing Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/servicespage/services-bg.png"
          alt="SkillKwiz network background"
          fill
          priority
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-[#050e2d]/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        {/* Sample Downloads Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3 sm:gap-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 text-xs sm:text-sm text-white">
          <span className="font-semibold text-[#ff9d00]">
            Sample Downloads (Demo):
          </span>
          <a
            href="/downloads/sample-assessment-report.pdf"
            download
            className="inline-flex items-center gap-1.5 text-[#48caed] hover:text-white hover:underline font-medium"
          >
            <Download className="w-3.5 h-3.5" /> Assessment Report (.pdf)
          </a>
          <a
            href="/downloads/sample-candidate-report.pdf"
            download
            className="inline-flex items-center gap-1.5 text-[#48caed] hover:text-white hover:underline font-medium"
          >
            <Download className="w-3.5 h-3.5" /> Candidate Report (.pdf)
          </a>
          <a
            href="/downloads/sample-assessment-details.csv"
            download
            className="inline-flex items-center gap-1.5 text-[#48caed] hover:text-white hover:underline font-medium"
          >
            <Download className="w-3.5 h-3.5" /> Assessment Details (.csv)
          </a>
        </div>

        {!isLoggedIn ? (
          authMode === "login" ? (
            /* Login Panel */
            <div className="bg-gradient-to-br from-[#2a3f72]/95 to-[#4f6491]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md max-w-md mx-auto shadow-2xl border border-white/15">
              <LoginForm
                onLogin={handleLogin}
                onSwitchToSignup={handleSwitchToSignup}
                defaultUserType={userType}
              />
            </div>
          ) : (
            /* Signup / Registration Panel */
            <div className="bg-gradient-to-br from-[#2a3f72]/95 to-[#4f6491]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md max-w-2xl mx-auto shadow-2xl border border-white/15">
              {/* Role Switcher */}
              <div className="grid grid-cols-2 gap-3 mb-6 p-1 bg-[#1e293b]/70 rounded-xl">
                <button
                  type="button"
                  onClick={() => setUserType("employee")}
                  className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
                    userType === "employee"
                      ? "bg-[#00418d] text-white shadow"
                      : "text-blue-200 hover:text-white"
                  }`}
                >
                  <User className="w-4 h-4" /> Employee Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => setUserType("employer")}
                  className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
                    userType === "employer"
                      ? "bg-[#00418d] text-white shadow"
                      : "text-blue-200 hover:text-white"
                  }`}
                >
                  <Building2 className="w-4 h-4" /> Employer Sign Up
                </button>
              </div>

              {userType === "employee" ? (
                <EmployeeRegistration
                  onNext={() => setRegistrationSuccessType("employee")}
                  onBackToLogin={handleSwitchToLogin}
                />
              ) : (
                <EmployerRegistration
                  onSubmit={() => setRegistrationSuccessType("employer")}
                  onBackToLogin={handleSwitchToLogin}
                />
              )}
            </div>
          )
        ) : (
          /* Logged-in Portal */
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                {userType === "employee" && employeeScreen === "assessment" && (
                  <button
                    type="button"
                    onClick={() => setEmployeeScreen("registration")}
                    className="inline-flex items-center gap-1 text-white/90 hover:text-white text-sm font-medium bg-white/10 px-3 py-1.5 rounded-lg"
                  >
                    <ChevronLeft className="w-4 h-4" /> Profile / Registration
                  </button>
                )}
                <span className="text-xs sm:text-sm font-medium text-blue-100 bg-white/10 px-3 py-1.5 rounded-full">
                  Demo Mode:{" "}
                  <strong className="text-white capitalize">{userType}</strong>{" "}
                  Portal
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-white/15 hover:bg-white/25 px-4 py-1.5 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>

            {userType === "employee" ? (
              <div className="bg-gradient-to-br from-[#2a3f72]/95 to-[#4f6491]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl border border-white/15">
                {employeeScreen === "registration" ? (
                  <EmployeeRegistration
                    onNext={() => setRegistrationSuccessType("employee")}
                    onBackToLogin={handleLogout}
                  />
                ) : (
                  <ScheduleAssessment />
                )}
              </div>
            ) : (
              <>
                {/* Employer Navigation Tabs */}
                <div className="bg-white/15 backdrop-blur-md rounded-xl p-1 mb-4 border border-white/15">
                  <div className="grid grid-cols-3 gap-1">
                    <button
                      type="button"
                      onClick={() => setEmployerScreen("profile")}
                      className={`py-2.5 px-3 text-center text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                        employerScreen === "profile"
                          ? "bg-[#00418d] text-white shadow"
                          : "text-blue-100 hover:bg-white/10"
                      }`}
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmployerScreen("assessment")}
                      className={`py-2.5 px-3 text-center text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                        employerScreen === "assessment"
                          ? "bg-[#00418d] text-white shadow"
                          : "text-blue-100 hover:bg-white/10"
                      }`}
                    >
                      Assessment Request
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmployerScreen("candidates")}
                      className={`py-2.5 px-3 text-center text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                        employerScreen === "candidates"
                          ? "bg-[#00418d] text-white shadow"
                          : "text-blue-100 hover:bg-white/10"
                      }`}
                    >
                      Candidate List
                    </button>
                  </div>
                </div>

                {/* Employer Content */}
                <div className="bg-gradient-to-br from-[#2a3f72]/95 to-[#4f6491]/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl border border-white/15">
                  {employerScreen === "profile" && <EmployerProfile />}
                  {employerScreen === "assessment" && (
                    <EmployerAssessmentRequest />
                  )}
                  {employerScreen === "candidates" && (
                    <EmployerCandidateList />
                  )}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* Registration Thank You Modal */}
      {registrationSuccessType && (
        <SuccessMessage
          title="Registration Successful!"
          message={
            registrationSuccessType === "employer"
              ? "Your employer account has been created successfully in demo mode. You can now access your profile, request assessments, and download sample candidate reports."
              : "Your employee account has been created successfully in demo mode. You can now proceed to schedule your skill assessment."
          }
          buttonText={
            registrationSuccessType === "employer"
              ? "Continue to Profile"
              : "Continue to Assessment"
          }
          onContinue={handleContinueAfterRegistration}
          onClose={() => setRegistrationSuccessType(null)}
        />
      )}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-5rem)] bg-[#050e2d] flex items-center justify-center text-white">
          Loading SkillKwiz Portal...
        </div>
      }
    >
      <ServicesPortal />
    </Suspense>
  );
}
