"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = ["Home", "About", "Works", "Contact"];

function NavigationWhite() {
  const pathname = usePathname(); // Add this
  const [active, setActive] = useState("Contact");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Reset menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setIsVisible(true);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    // Add passive option for better performance
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll, { passive: true });
    };
  }, [lastScrollY]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[9999] flex flex-col md:flex-row justify-center items-center w-full mx-auto pt-5 md:pt-6 overflow-visible transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.5)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="text-black md:block hidden text-xl md:text-2xl md:absolute md:left-[50px] mb-2 md:mb-0">
        <Link href="/" aria-current="page" className="inline-block">
          iwebx
        </Link>
      </div>
      <div className="text-black md:hidden block text-xl md:text-2xl absolute top-5 left-[15px] mb-2 md:mb-0">
        <Link href="/" aria-current="page" className="inline-block">
          iwebx
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden absolute right-5 top-5 text-black z-[10000]"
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

      {/* Desktop Navigation */}
      <div className="hidden md:block rounded-[100px] p-[2px] static overflow-hidden w-full md:w-auto max-w-[95%] md:max-w-none bg-black/5">
        <div className="rounded-[62.5rem] inline-block relative overflow-hidden  w-full md:w-auto bg-white/30">
          <div className="relative z-[1] text-black tracking-[-0.01em] border border-black/10 rounded-[62.5rem] p-0 text-[0.9rem] leading-[1.42] no-underline flex w-full md:w-auto">
            <Link
              href="/"
              aria-current="page"
              className="relative z-[5] text-black rounded-[40px] flex items-center min-h-[2.25rem] px-4 md:px-5 no-underline"
            >
              <div className="text-[0.8rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                Home
              </div>
            </Link>
            <Link
              href="/about"
              className="relative z-[5] text-black rounded-[40px] flex items-center min-h-[2.25rem] px-3 md:px-5 no-underline"
            >
              <div className="text-[0.75rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                About
              </div>
            </Link>
            <Link
              href="/work"
              className="relative z-[5] text-black rounded-[40px] flex items-center min-h-[2.25rem] px-3 md:px-5 no-underline"
            >
              <div className="text-[0.75rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                Works
              </div>
            </Link>
            <Link
              href="#"
              className="relative z-[5] text-black rounded-[40px] flex items-center min-h-[2.25rem] px-3 md:px-5 no-underline"
            >
              <div className="text-[0.75rem] md:text-[0.9rem] font-medium transition-opacity duration-[450ms] hover:opacity-75">
                Apply
              </div>
            </Link>
            <Link
              href="/contact"
              className="relative text-black cursor-pointer rounded-[62rem] mx-auto text-[0.8rem] md:text-[0.9rem] font-normal no-underline transition-all duration-200 shadow-[0_4px_11px_rgba(0,0,0,0.2)]"
            >
              <div className="relative bg-black/10 rounded-[62rem] flex flex-row justify-center items-center px-3 py-3 md:px-[1.875rem] md:py-[0.8rem] transition-shadow duration-200 overflow-hidden shadow-[inset_0_0_7px_rgba(0,0,0,0.18)] hover:shadow-[inset_0_0_12px_rgba(0,0,0,0.3)]">
                <div className="relative z-[4] text-black text-[0.75rem] md:text-[0.9rem]">
                  Contact
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 right-0 bg-white/80 backdrop-blur-[20px] border-t border-black/10 z-[9998]">
          <div className="flex flex-col py-4">
            <Link
              href="/"
              className="text-black px-6 py-3 hover:bg-black/10 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">Home</div>
            </Link>
            <Link
              href="/about"
              className="text-black px-6 py-3 hover:bg-black/10 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">About</div>
            </Link>
            <Link
              href="/work"
              className="text-black px-6 py-3 hover:bg-black/10 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">Works</div>
            </Link>
            <Link
              href="#"
              className="text-black px-6 py-3 hover:bg-black/10 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="text-[0.9rem] font-medium">Apply</div>
            </Link>
            <Link
              href="/contact"
              className="text-black mx-6 my-2 rounded-[62rem] bg-black/10 hover:bg-black/20 transition-colors"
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

export default NavigationWhite;
