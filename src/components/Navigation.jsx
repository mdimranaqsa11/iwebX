"use client";

import React, { useState } from "react";
import Link from "next/link";

function Navigation() {
  const [active, setActive] = useState("Contact");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] flex flex-col md:flex-row justify-center items-center w-full mx-auto pt-5 md:pt-6 backdrop-blur-[5px] overflow-visible">
      <div className="text-white text-xl md:text-2xl md:absolute md:left-[50px] mb-2 md:mb-0">
        <Link href="/" aria-current="page" className="inline-block">
          iwebx
        </Link>
      </div>

      {/* Mobile Menu Button - only visible on small screens */}
      <button
        className="md:hidden absolute right-5 top-5 text-white z-[10000]"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {mobileMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Desktop Navigation - hidden on mobile by default */}
      <div className="hidden md:block border-[1.5px] border-transparent rounded-[100px] p-[2px] static overflow-hidden w-full md:w-auto max-w-[95%] md:max-w-none">
        <div className="rounded-[62.5rem] inline-block relative overflow-hidden backdrop-blur-[20px] w-full md:w-auto">
          <div className="relative z-[1] text-white tracking-[-0.01em] border border-white/10 rounded-[62.5rem] p-0 text-[0.9rem] leading-[1.42] no-underline flex w-full md:w-auto">
            <Link
              href="/"
              aria-current="page"
              className="relative z-[5] text-white rounded-[40px] flex items-center min-h-[2.25rem] px-4 md:px-5 no-underline"
            >
              <div className="text-[0.8rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                Home
              </div>
            </Link>
            <Link
              href="/about"
              className="relative z-[5] text-white rounded-[40px] flex items-center min-h-[2.25rem] px-3 md:px-5 no-underline"
            >
              <div className="text-[0.75rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                About
              </div>
            </Link>
            <Link
              href="/work"
              className="relative z-[5] text-white rounded-[40px] flex items-center min-h-[2.25rem] px-3 md:px-5 no-underline"
            >
              <div className="text-[0.75rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                Works
              </div>
            </Link>
            <Link
              href="/#"
              className="relative z-[5] text-white rounded-[40px] flex items-center min-h-[2.25rem] px-3 md:px-5 no-underline"
            >
              <div className="text-[0.75rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                Apply
              </div>
            </Link>
            <Link
              href="/contact"
              className="relative text-white cursor-pointer rounded-[62rem] mx-auto text-[0.8rem] md:text-[0.9rem] font-normal no-underline transition-all duration-200 shadow-[0_4px_11px_rgba(0,0,0,0.5)]"
            >
              <div className="relative bg-transparent rounded-[62rem] flex flex-row justify-center items-center px-3 py-3 md:px-[1.875rem] md:py-[0.8rem] transition-shadow duration-200 overflow-hidden shadow-[inset_0_0_7px_rgba(255,255,255,0.18)] hover:shadow-[inset_0_0_7px_rgba(255,255,255,0.6)]">
                <div className="relative z-[4] text-white text-[0.75rem] md:text-[0.9rem]">
                  Contact
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu - only visible when menu is open */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/20 shadow-2xl z-[9998]">
          <div className="flex flex-col py-4 px-2">
            <Link
              href="/"
              className="text-white px-6 py-3 mx-2 my-1 rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">Home</div>
            </Link>
            <Link
              href="/about"
              className="text-white px-6 py-3 mx-2 my-1 rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">About</div>
            </Link>
            <Link
              href="/work"
              className="text-white px-6 py-3 mx-2 my-1 rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">Works</div>
            </Link>
            <Link
              href="#"
              className="text-white px-6 py-3 mx-2 my-1 rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">Apply</div>
            </Link>
            <Link
              href="/contact"
              className="text-white mx-4 my-2 rounded-full bg-white/15 hover:bg-white/25 transition-all duration-300 backdrop-blur-md shadow-lg border border-white/20"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="px-6 py-3 text-center">
                <div className="text-[0.9rem] font-medium">Contact</div>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navigation;
