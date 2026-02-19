"use client";

import Link from "next/link";
import { Instagram, Linkedin, Github, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-white px-4 pb-8 pt-16 sm:px-6 sm:pb-10 sm:pt-20 md:pt-24 lg:pt-28">
      {/* BIG BRAND TEXT */}
      <h1 className="text-center text-[13vw] font-bold leading-none tracking-tight text-indigo-600 sm:text-[12vw] md:text-[11vw] lg:text-[10vw]">
        iwebx{" "}
        <span className="bg-gradient-to-r from-indigo-700 to-neutral-900 bg-clip-text text-transparent">
          tech
        </span>
      </h1>

      <div className="mx-auto mt-12 px-4 pb-8 sm:mt-16 sm:px-6 md:mt-20 md:pb-10 lg:px-8">
        <div className="flex flex-col gap-8 sm:gap-10 md:flex-row md:items-center md:justify-between">
          {/* Important links */}
          <div className="flex flex-wrap gap-4 text-sm text-neutral-600 sm:gap-5 md:gap-6">
            <Link href="/services" className="transition hover:text-black">
              Services
            </Link>
            <Link href="/work" className="transition hover:text-black">
              Work
            </Link>
            <Link href="/about" className="transition hover:text-black">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-black">
              Contact
            </Link>
            <Link href="/privacy" className="transition hover:text-black">
              Privacy Policy
            </Link>
          </div>

          {/* Social icons */}
          <div className="flex gap-3 sm:gap-4">
            <SocialIcon
              href="https://www.instagram.com/iwebx.tech?igsh=MTVsZGthNmY0eGRpdA%3D%3D&utm_source=qr"
              icon={<Instagram size={18} />}
            />
            <SocialIcon
              href="https://www.facebook.com/share/1CBTvEzG8q/?mibextid=wwXIfr"
              icon={<Facebook size={18} />}
            />
            <SocialIcon href="#" icon={<Linkedin size={18} />} />
            <SocialIcon href="#" icon={<Github size={18} />} />
          </div>
        </div>

        {/* Copyright */}
        <p className="mt-8 text-xs text-neutral-500 sm:mt-10">
          © {new Date().getFullYear()} iWebX. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function SocialIcon({ href, icon }) {
  return (
    <Link
      href={href}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 transition hover:bg-neutral-100 sm:h-10 sm:w-10"
    >
      {icon}
    </Link>
  );
}
