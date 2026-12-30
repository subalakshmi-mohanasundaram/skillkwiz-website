import Image from "next/image";
import Link from "next/link";
import AboutVideoPlayer from "@/components/about-video-player";

const pillars = [
  {
    gif: "/images/aboutpage/eye.gif",
    alt: "Our Vision animation",
    title: "OUR VISION",
    description:
      "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    gif: "/images/aboutpage/mission.gif",
    alt: "Our Mission animation",
    title: "OUR MISSION",
    description:
      "To provide organizations with accurate, secure, and authenticated insights into the skill levels of their current and prospective workforce.",
  },
  {
    gif: "/images/aboutpage/purpose.gif",
    alt: "Our Purpose animation",
    title: "OUR PURPOSE",
    description:
      "To create lasting stakeholder value through skill assessments conducted with knowledge, integrity, trust, respect, and security.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#001a40]/65 z-0" />

        <div className="absolute right-0 top-0 h-full w-1/2 opacity-25 pointer-events-none flex items-center justify-end pr-6">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            aria-hidden="true"
            className="w-80 md:w-96 h-auto object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-blue-100 mb-7 leading-relaxed">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/services?mode=signup"
              className="inline-flex items-center justify-center bg-[#f73c5c] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#e02d4c] transition-colors shadow-lg"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Purpose Cards */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="group bg-white border border-slate-100 hover:bg-[#00418d] hover:border-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md hover:shadow-xl flex flex-col items-center text-center"
            >
              <div className="w-28 h-28 flex items-center justify-center rounded-full bg-slate-50 group-hover:bg-white transition-colors mb-4 p-2">
                <img
                  src={item.gif}
                  alt={item.alt}
                  width={96}
                  height={96}
                  className="w-24 h-24 object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-lg font-bold group-hover:text-white transition-colors duration-300 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 group-hover:text-blue-50 transition-colors duration-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="w-full bg-slate-50/70 py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <blockquote className="border-l-4 border-[#f73c5c] pl-4 py-1 text-slate-700 italic mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value...&rdquo;
              </blockquote>
              <p className="text-sm text-slate-600 font-medium">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="md:col-span-6 flex justify-center items-center gap-3 sm:gap-4">
              <img
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration"
                className="h-56 sm:h-64 md:h-72 w-auto object-contain rounded-xl shadow-md animate-float-delay-2"
              />
              <img
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Hands joined in collaboration"
                className="h-64 sm:h-72 md:h-80 w-auto object-contain rounded-xl shadow-md animate-float-delay-1"
              />
              <img
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Diverse team working together"
                className="h-56 sm:h-64 md:h-72 w-auto object-contain rounded-xl shadow-md animate-float-delay-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full max-w-[280px] shrink-0">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <div className="bg-[#f73c5c] p-3 pb-0">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    width={300}
                    height={300}
                    className="w-full h-auto rounded-t-lg object-cover"
                  />
                </div>
                <div className="bg-[#f73c5c] text-white text-center py-3 font-bold text-lg">
                  CEO
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d]">
                Venugopal B A
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-slate-700 leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-slate-50/70 py-10 md:py-12">
        <div className="max-w-5xl mx-auto px-6">
          <AboutVideoPlayer />
        </div>
      </section>
    </div>
  );
}
