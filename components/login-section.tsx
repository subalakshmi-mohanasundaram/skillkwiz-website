"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginSection() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/services");
  };

  return (
    <section className="py-10 md:py-14 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          {/* Left side - Light-themed professional illustration */}
          <div className="relative bg-[#f0f7ff] flex items-center justify-center p-4 sm:p-6 min-h-[280px]">
            <img
              src="/images/login-illustration.jpg"
              alt="Professional reviewing verified skill assessments on a laptop"
              className="w-full h-full max-h-[380px] object-contain rounded-xl"
            />
          </div>

          {/* Right side - Login Form */}
          <div className="bg-[#00418d] p-7 sm:p-9 flex items-center">
            <div className="w-full">
              <h2 className="text-2xl font-bold text-white mb-1">
                Sign in to SkillKwiz
              </h2>
              <p className="text-xs text-blue-200 mb-5">
                Frontend demo portal — sign in or create an account to explore.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="w-full bg-white text-slate-800 placeholder-slate-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="w-full bg-white text-slate-800 placeholder-slate-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-white cursor-pointer">
                    <input type="checkbox" className="h-4 w-4 mr-2 rounded" />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setDemoNotice(
                        "Password reset is simulated in this frontend demo. Please continue to the Services portal."
                      )
                    }
                    className="text-[#48caed] hover:underline"
                  >
                    Forget Password?
                  </button>
                </div>

                {demoNotice && (
                  <p className="text-xs text-amber-200 bg-white/10 border border-amber-300/30 rounded-md px-3 py-2">
                    {demoNotice}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73c5c] text-white p-3 rounded-lg font-semibold hover:bg-[#e02d4c] transition-colors shadow-md"
                >
                  Sign In
                </button>

                <div className="text-center text-white pt-1">
                  <p className="text-sm text-blue-100">
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/services?mode=signup"
                      className="text-[#ff9d00] font-semibold hover:underline"
                    >
                      Sign Up
                    </Link>
                  </p>
                </div>

                <div className="text-center text-white pt-1">
                  <p className="mb-2 text-xs text-blue-200">
                    — Or Login with —
                  </p>
                  <div className="flex justify-center space-x-3">
                    <button
                      type="button"
                      onClick={() =>
                        setDemoNotice(
                          "Google Sign-In is disabled in this frontend demo. Use Sign In or Sign Up."
                        )
                      }
                      aria-label="Login with Google (Demo)"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.71 4.71 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.98-3.46.98-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10 10 0 0 0 12 22Z"
                          fill="#34A853"
                        />
                        <path
                          d="M6.28 13.74a6 6 0 0 1 0-3.48V7.62H2.87a10 10 0 0 0 0 8.76l3.41-2.64Z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.98 14.76 2 12 2a10 10 0 0 0-9.13 5.62l3.41 2.64c.81-2.41 3.06-4.21 5.72-4.21Z"
                          fill="#EA4335"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDemoNotice(
                          "Apple Sign-In is disabled in this frontend demo. Use Sign In or Sign Up."
                        )
                      }
                      aria-label="Login with Apple (Demo)"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
