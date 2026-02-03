"use client";

import Image from "next/image";
import { Cpu, Layout, Box, Sparkles } from "lucide-react";

export default function WhyWorkWithUs() {
  return (
    <section className="bg-white py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-12 text-center sm:mb-14 md:mb-16 lg:mb-20">
          <h2 className="text-3xl font-semibold text-black sm:text-4xl md:text-5xl">
            Why Work With iWebX
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-[2fr_1fr]">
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
          <div className="relative rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 p-6 text-white sm:rounded-3xl sm:p-8">
            <h4 className="mb-4 text-xl font-semibold sm:mb-6 sm:text-2xl">
              Founder & CEO
            </h4>

            <div className="overflow-hidden rounded-xl sm:rounded-2xl">
              <Image
                src="/images/WhatsApp Image 2026-01-29 at 7.49.22 AM.jpeg"
                alt="Founder"
                width={600}
                height={400}
                className="w-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-full bg-white/10 px-3 py-2 backdrop-blur-md sm:mt-6 sm:px-4">
              <div className="flex -space-x-2">
                <img
                  className="h-6 w-6 rounded-full border border-white sm:h-7 sm:w-7"
                  src="https://i.pravatar.cc/40?img=1"
                  alt="Team member 1"
                />
                <img
                  className="h-6 w-6 rounded-full border border-white sm:h-7 sm:w-7"
                  src="https://i.pravatar.cc/40?img=2"
                  alt="Team member 2"
                />
                <img
                  className="h-6 w-6 rounded-full border border-white sm:h-7 sm:w-7"
                  src="https://i.pravatar.cc/40?img=3"
                  alt="Team member 3"
                />
              </div>
              <span className="text-xs text-white/90 sm:text-sm">
                Built with growing teams
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
