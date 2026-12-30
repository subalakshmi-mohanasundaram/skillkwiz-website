"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  badge: string;
  backgroundImage: string;
  imageAlt: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    badge: "Identity Verified",
    description:
      "Evaluate your knowledge with our comprehensive skill tests and verified identity checks.",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Identity verification card for authenticated SkillKwiz assessments",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    badge: "Precision Selection",
    description: "Interactive quizzes designed by industry experts.",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting the top qualified candidate from a talent pool",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    badge: "Secure Centers",
    description: "Continuous improvement through personalized feedback.",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates taking proctored assessments in a secure testing center",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    badge: "Skill Library",
    description: "Connect verified skills with the right opportunities.",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Tested badge and stack of books representing the SkillKwiz Skill Library",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div
        className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200/80"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-roledescription="carousel"
        aria-label="SkillKwiz Highlights"
      >
        {/* Sliding Track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className="w-full shrink-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/70"
              aria-hidden={index !== currentSlide}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[340px] sm:min-h-[360px] md:h-[380px]">
                {/* Image Side — Full, Uncropped, No Header Overlap */}
                <div className="lg:col-span-6 h-52 sm:h-64 lg:h-full bg-white flex items-center justify-center p-4 sm:p-6">
                  <img
                    src={slide.backgroundImage}
                    alt={slide.imageAlt}
                    className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg"
                  />
                </div>

                {/* Content Side */}
                <div className="lg:col-span-6 px-6 sm:px-10 py-6 sm:py-8 pb-14 lg:pb-10 flex flex-col items-center lg:items-start text-center lg:text-left justify-center">
                  <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide bg-[#69226F]/10 text-[#69226F]">
                    {slide.badge}
                  </span>

                  {/* Letter Tiles */}
                  <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2 sm:gap-3 mb-4">
                    {slide.letters.map((letter, letterIndex) => (
                      <div
                        key={letterIndex}
                        className="w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#2a8bea] text-white text-xl sm:text-2xl font-bold rounded-lg shadow-md transform transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
                      >
                        {letter}
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base max-w-md">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2.5 rounded-full shadow-md border border-slate-200 z-10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 text-[#00418d]" />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2.5 rounded-full shadow-md border border-slate-200 z-10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 text-[#00418d]" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-2.5 z-10">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] ${
                index === currentSlide
                  ? "bg-[#f73c5c] w-8"
                  : "bg-slate-300 hover:bg-slate-400 w-2.5"
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentSlide ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
