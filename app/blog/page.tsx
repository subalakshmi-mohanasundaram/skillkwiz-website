"use client";

import Image from "next/image";
import { useState } from "react";

const featuredPosts = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
  },
];

const secondaryPosts = [
  {
    img: "/images/blogpage/4.png",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
  },
  {
    img: "/images/blogpage/5.png",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
  },
];

const knowledgeArticles = [
  {
    img: "/images/blogpage/6.png",
    meta: "Trends to Watch in 2025",
    title: "The Future of Online Learning",
  },
  {
    img: "/images/blogpage/7.png",
    meta: "Trends to Watch in 2025",
    title: "5 Essential Skills to Boost Your Career in 2025",
  },
  {
    img: "/images/blogpage/8.png",
    meta: "Trends to Watch in 2025",
    title: "How Gamification Enhances Learning & Engagement",
  },
  {
    img: "/images/blogpage/1.png",
    meta: "Trends to Watch in 2025",
    title: "5 Essential Skills to Boost Your Career in 2025",
  },
  {
    img: "/images/blogpage/4.png",
    meta: "Trends to Watch in 2025",
    title: "The Power of Microlearning",
  },
  {
    img: "/images/blogpage/2.png",
    meta: "Trends to Watch in 2025",
    title: "Revolutionizing the Way We Learn",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-white py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Intro & Featured Posts */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-[#00418d] text-center mb-3">
            Mastering Knowledge & Growth
          </h1>
          <p className="text-center text-slate-600 max-w-3xl mx-auto mb-5">
            In a world of constant change, continuous learning is the key to
            success...
          </p>

          {/* Interactive Indicators */}
          <div className="flex justify-center gap-2 mb-7">
            {featuredPosts.map((_, index) => (
              <button
                type="button"
                key={index}
                aria-label={`Highlight post ${index + 1}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setHoveredIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  hoveredIndex === index
                    ? "w-24 sm:w-40 bg-[#00418d]"
                    : "w-12 sm:w-20 bg-[#c3dfff]"
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredPosts.map((post, index) => (
              <article
                key={post.title}
                className="flex flex-col h-full bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h2 className="text-lg font-bold text-slate-900 mb-1.5 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#00418d] font-medium mt-auto">
                    {post.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {secondaryPosts.map((post) => (
            <article
              key={post.title}
              className="flex flex-col h-full bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-slate-900 mb-1.5 leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-600 mt-auto">
                  {post.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Knowledge Articles */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-2">
            Mastering Knowledge & Growth
          </h2>
          <p className="max-w-4xl text-slate-600 mb-6 leading-relaxed">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {knowledgeArticles.map((article, idx) => (
              <div
                key={`${article.title}-${idx}`}
                className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition-colors"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-200">
                  <Image
                    src={article.img}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#00418d] mb-1">
                    {article.meta}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {article.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
