import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden bg-[#001d4a]">
      {/* Cohesive Full-Bleed Blue Network Background */}
      <div className="absolute inset-0">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-85"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a42]/60 via-[#002863]/50 to-[#001a42]/80" />
        <div className="absolute inset-0 flex justify-center items-center opacity-35 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-[420px] md:w-[540px] max-w-full h-auto object-contain"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73c5c]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-10 text-sm sm:text-base text-blue-100">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br className="hidden sm:inline" /> Experience the difference
          SkillKwiz can make in your organization.
        </p>

        {/* Responsive Card Fan — Clean Grid on Mobile/Tablet, Subtle Tilt on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-4 items-stretch mb-12 max-w-5xl mx-auto">
          {/* Skill Library Card */}
          <div className="bg-white rounded-xl p-6 text-slate-800 shadow-xl flex flex-col items-center text-center transition-all duration-300 lg:-rotate-3 lg:translate-y-3 hover:rotate-0 hover:-translate-y-2 hover:z-30">
            <div className="w-20 h-20 bg-[#c3dfff]/70 rounded-full flex items-center justify-center mb-4 p-2">
              <img
                src="/images/homepage/books.gif"
                alt="Skill Library animation"
                width={64}
                height={64}
                className="w-16 h-16 object-contain"
              />
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Skill Library
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card */}
          <div className="bg-white rounded-xl p-6 text-slate-800 shadow-2xl flex flex-col items-center text-center transition-all duration-300 z-20 ring-2 ring-[#48caed]/40 hover:-translate-y-2">
            <div className="w-20 h-20 bg-[#c3dfff]/70 rounded-full flex items-center justify-center mb-4 p-2">
              <img
                src="/images/homepage/guard.gif"
                alt="Secure Testing animation"
                width={64}
                height={64}
                className="w-16 h-16 object-contain"
              />
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Secure Testing
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card */}
          <div className="bg-white rounded-xl p-6 text-slate-800 shadow-xl flex flex-col items-center text-center transition-all duration-300 lg:rotate-3 lg:translate-y-3 hover:rotate-0 hover:-translate-y-2 hover:z-30">
            <div className="w-20 h-20 bg-[#c3dfff]/70 rounded-full flex items-center justify-center mb-4 p-2">
              <img
                src="/images/homepage/dollar.gif"
                alt="Flexible Pricing animation"
                width={64}
                height={64}
                className="w-16 h-16 object-contain"
              />
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Flexible Pricing
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center relative z-20">
          <h3 className="text-2xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm sm:text-base text-blue-100">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/services?mode=signup"
              className="inline-flex items-center justify-center bg-[#f6c648] text-slate-900 px-8 py-3 rounded-full font-semibold hover:bg-[#ff9d00] transition-colors shadow-lg"
            >
              Get Started
            </Link>
            <a
              href="/downloads/sample-assessment-report.pdf"
              download
              className="inline-flex items-center justify-center bg-white/15 backdrop-blur-sm border border-[#48caed]/60 text-[#48caed] hover:bg-white/25 px-7 py-3 rounded-full font-semibold transition-colors"
            >
              Download Sample Report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
