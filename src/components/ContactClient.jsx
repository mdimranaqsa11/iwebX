"use client";

import Footer from "@/components/Footer";
import LetsTalkCTA from "@/components/LetsTalkCTA";
import NavigationWhite from "@/components/Navigation2";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import Image from "next/image";
import { Cpu, Layout, Box, Sparkles } from "lucide-react";

export default function ContactClient() {
  return (
    <>
      <NavigationWhite />
      <section className="min-h-screen bg-white px-4 py-16 sm:px-6 md:px-10 lg:px-16 ">
        <div className="mx-auto max-w-7xl">
          {/* Page Title */}
          <h1 className="mb-16 mt-10 text-4xl font-normal text-black sm:mb-20 sm:text-5xl md:text-6xl lg:mb-24">
            Contact
          </h1>

          {/* Main Grid */}
          <div className="w-full">
            {/* LEFT SIDE - Contact Info */}
            <div className="space-y-16 sm:space-y-20">
              {/* Founder Section */}
              <div className="space-y-4">
                <h2 className="text-2xl font-normal text-black sm:text-3xl">
                  Founder
                </h2>
                <p className="text-lg text-black sm:text-xl">+91 98-68438203</p>
                <p className="text-lg text-black sm:text-xl">
                  iwebx.techai@gmail.com
                </p>
              </div>

              {/* Co-Founder Section */}
              <div className="space-y-4">
                <h2 className="text-2xl font-normal text-black sm:text-3xl">
                  Co-Founder
                </h2>
                <p className="text-lg text-black sm:text-xl">+91 7011733779</p>
                <p className="text-lg text-black sm:text-xl">
                  iwebx.techai@gmail.com
                </p>
              </div>

              {/* Horizontal Divider */}
              <div className="border-t-2 border-black"></div>

              {/* Address Section */}
              <div className="space-y-4">
                <h2 className="text-2xl font-normal text-black sm:text-3xl">
                  Address
                </h2>
                <p className="text-lg text-black sm:text-xl">
                  New Delhi, India
                </p>
              </div>
            </div>

            {/* RIGHT SIDE - Image */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none lg:aspect-auto lg:h-[600px]">
              <Image
                src="/images/WhatsApp Image 2026-01-29 at 7.51.46 AM.jpeg"
                alt="Contact visual"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 md:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
          {/* Heading */}
          <div className="mb-12 text-center sm:mb-14 md:mb-16 lg:mb-20">
            <h2 className="text-3xl font-semibold text-black sm:text-4xl md:text-5xl">
              Why Work With iWebX
            </h2>
          </div>

          {/* Grid */}
          <div className="w-full">
            {/* LEFT CARD */}
            <div
              className="relative rounded-2xl p-8 text-white sm:rounded-3xl sm:p-10 md:p-12 lg:p-14"
              style={{
                backgroundImage:
                  "radial-gradient(circle farthest-corner at 100% 100%, #4f47d6 44%, #201919)",
              }}
            >
              <h3 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Built for modern growth
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:mt-6 sm:text-base">
                iWebX helps startups and growing teams build scalable digital
                products by combining design, engineering, and AI.
              </p>

              {/* FEATURE CARDS */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 md:mt-12 md:gap-6">
                {[
                  {
                    title: "AI Solutions",
                    desc: "Smart automation, chatbots & AI integrations",
                    icon: <Cpu size={18} />,
                  },
                  {
                    title: "Web Development",
                    desc: "Fast, scalable & conversion-focused websites",
                    icon: <Layout size={18} />,
                  },
                  {
                    title: "Product Design",
                    desc: "UX/UI systems built for real users",
                    icon: <Box size={18} />,
                  },
                  {
                    title: "SaaS Ready",
                    desc: "Architecture built to scale with your product",
                    icon: <Sparkles size={18} />,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-md sm:rounded-2xl sm:p-6"
                  >
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 sm:mb-4 sm:h-9 sm:w-9">
                      {item.icon}
                    </div>
                    <h4 className="text-sm font-medium sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:mt-2 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT CARD */}
          </div>
        </div>
      </section>
      <LetsTalkCTA />
      <Footer />
    </>
  );
}
