"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Full SkillKwiz SVG Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#69226F] rounded-md"
          aria-label="SkillKwiz Home"
        >
          <img
            src="/images/skillkwiz-logo.svg"
            alt="SkillKwiz - How much do you know?"
            width={220}
            height={58}
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative group px-3 lg:px-4 py-2 text-sm lg:text-base font-medium transition-colors rounded-md ${
                  isActive
                    ? "text-[#69226F] font-semibold"
                    : "text-slate-700 hover:text-[#69226F]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-3 right-3 bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#ff9d00] via-[#f73c5c] to-[#2a8bea] transition-transform duration-300 origin-left ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/services"
            className="px-4 py-2 text-sm font-semibold text-[#69226F] border border-[#69226F]/30 rounded-full hover:bg-[#69226F]/5 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/services?mode=signup"
            className="px-5 py-2 text-sm font-semibold text-white bg-[#f73c5c] hover:bg-[#e02d4c] rounded-full shadow-sm transition-colors"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[#69226F] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#69226F]"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-lg">
          <nav
            className="px-4 py-3 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#69226F]/10 text-[#69226F] font-semibold"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#69226F]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex flex-col sm:flex-row gap-2 pt-3 mt-2 border-t border-slate-200">
              <Link
                href="/services"
                onClick={closeMenu}
                className="w-full text-center px-4 py-2.5 text-sm font-semibold text-[#69226F] border border-[#69226F]/40 rounded-full hover:bg-[#69226F]/5 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/services?mode=signup"
                onClick={closeMenu}
                className="w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#f73c5c] hover:bg-[#e02d4c] rounded-full transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
