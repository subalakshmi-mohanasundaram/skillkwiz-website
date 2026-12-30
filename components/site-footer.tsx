import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Us Column */}
          <div>
            <Link href="/" className="inline-block mb-3">
              <img
                src="/images/skillkwiz-logo-light.svg"
                alt="SkillKwiz"
                width={180}
                height={48}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-blue-100 mb-4 leading-relaxed">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="text-sm">
              <a
                href="mailto:info@skillkwiz.com"
                className="text-[#48caed] hover:underline"
              >
                Contact
              </a>
              <span className="mx-2 text-blue-300">|</span>
              <Link
                href="/services?mode=signup"
                className="text-[#48caed] hover:underline"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white hover:underline"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white hover:underline">
                  Blog
                </Link>
              </li>
            </ul>
            <h4 className="text-sm font-semibold mt-5 mb-2 text-[#ff9d00]">
              Sample Demo Downloads
            </h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href="/downloads/sample-assessment-report.pdf"
                  download
                  className="text-[#48caed] hover:underline"
                >
                  Sample Assessment Report (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/downloads/sample-candidate-report.pdf"
                  download
                  className="text-[#48caed] hover:underline"
                >
                  Sample Candidate Report (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/downloads/sample-assessment-details.csv"
                  download
                  className="text-[#48caed] hover:underline"
                >
                  Sample Assessment Details (CSV)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact Info</h3>
            <div className="space-y-2 text-sm text-blue-100">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@skillkwiz.com"
                  className="text-[#48caed] hover:underline"
                >
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919740377330"
                  className="text-[#48caed] hover:underline"
                >
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700/80">
        <div className="max-w-7xl mx-auto px-6 py-3 text-sm text-center text-blue-200">
          Copyright © 2025 SkillKwiz. Demo build for AOW assignment review.
        </div>
      </div>
    </footer>
  );
}
