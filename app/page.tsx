"use client";

import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Video Section */}
      <section className="relative w-full min-h-[480px] md:min-h-[540px] lg:min-h-[580px] text-white overflow-hidden flex items-center bg-[#002352]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#001a40]/60" />

        <div className="max-w-7xl mx-auto w-full px-6 py-10 md:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Assessments in Secure Centers
              </h1>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73c5c] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#e02d4c] transition-colors shadow-lg"
                >
                  Get Started
                </Link>
                <Link
                  href="/services?mode=signup"
                  className="inline-flex items-center justify-center bg-white/15 backdrop-blur-sm border border-white/40 text-white px-7 py-3 rounded-full font-semibold hover:bg-white/25 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            </div>

            {/* Animated Globe */}
            <div className="flex justify-center items-center">
              <img
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment network animation"
                width={380}
                height={380}
                className="w-56 sm:w-72 md:w-80 lg:w-96 h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call Center Visual Banner */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 -mt-10 sm:-mt-14 md:-mt-20">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100">
          <Image
            src="/images/homepage/call-center.png"
            alt="Assessments in secure testing centers"
            width={1280}
            height={636}
            priority
            className="w-full h-auto max-h-[300px] sm:max-h-[360px] object-contain bg-white"
          />
        </div>
      </div>

      {/* SkillKwiz Tag + 4-Slide Homepage Carousel */}
      <section className="relative z-10 pt-8 md:pt-10 pb-6 bg-white">
        <div className="max-w-7xl mx-auto px-6 mb-5">
          <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 inline-block transform skew-x-6 rounded-sm shadow-sm">
            <div className="transform -skew-x-6">
              <h2 className="text-lg sm:text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>
        </div>

        <LetterCarousel />
      </section>

      {/* Core Sections */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
