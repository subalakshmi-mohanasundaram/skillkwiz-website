import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-14 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left side stacked images */}
          <div className="relative w-full max-w-[300px] md:w-1/3 h-[300px] sm:h-[340px] md:h-[380px] mx-auto">
            <div className="absolute top-0 left-0 w-[78%] h-[82%] transform -rotate-6 hover:-rotate-2 transition-transform duration-300 z-10 shadow-lg rounded-xl overflow-hidden">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute bottom-0 right-2 w-[78%] h-[82%] transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-md rounded-xl overflow-hidden">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full md:w-1/3 text-center my-4 md:my-0 z-20">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-slate-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side stacked images */}
          <div className="relative w-full max-w-[300px] md:w-1/3 h-[300px] sm:h-[340px] md:h-[380px] mx-auto">
            <div className="absolute top-0 right-0 w-[78%] h-[82%] transform rotate-6 hover:rotate-2 transition-transform duration-300 z-10 shadow-lg rounded-xl overflow-hidden">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute bottom-0 left-2 w-[78%] h-[82%] transform -rotate-3 hover:rotate-0 transition-transform duration-300 shadow-md rounded-xl overflow-hidden">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
