"use client";

import { motion } from "framer-motion";
import TeamSection from "@/components/TeamSection";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import LetsTalkCTA from "@/components/LetsTalkCTA";
import { Box, Cpu, Layout, Sparkle } from "lucide-react";
import Footer from "./Footer";

export default function AboutClient() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:px-10 md:py-24 lg:py-32"
      >
        <div className="grid gap-8">
          <div>
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="mt-4 text-gray-600">
              We deliver innovative digital solutions that help businesses grow.
            </p>
          </div>
          <div>
            <img src="/images/modern-equipped-computer-lab.jpg" alt="pic" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="mt-4 text-gray-600">
              Building long-term partnerships through quality and innovation.
            </p>
          </div>
          <div>
            <img
              src="/images/WhatsApp Image 2026-02-07 at 7.59.28 AM (1).jpeg"
              alt=""
              srcset=""
            />
          </div>
        </div>
      </motion.div>

      <TeamSection />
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
                    icon: <Sparkle size={18} />,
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
                The Future
              </h4>

              <div className="overflow-hidden rounded-xl sm:rounded-2xl">
                <img
                  src="https://img.freepik.com/free-photo/cyber-security-expert-working-with-technology-neon-lights_23-2151645562.jpg?t=st=1770046497~exp=1770050097~hmac=68482ade73435ceff64ca2fa59be1208f15ed033a25e1b965edf513bf53deaa1&w=1060"
                  alt="pic"
                ></img>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-full bg-white/10 px-3 py-2 backdrop-blur-md sm:mt-6 sm:px-4">
                <div className="flex -space-x-2">
                  <img
                    className="h-6 w-6 rounded-full border border-white sm:h-7 sm:w-7"
                    src="https://i.pravatar.cc/40?img=15"
                    alt="Team member 1"
                  />
                  <img
                    className="h-6 w-6 rounded-full border border-white sm:h-7 sm:w-7"
                    src="https://i.pravatar.cc/40?img=22"
                    alt="Team member 2"
                  />
                  <img
                    className="h-6 w-6 rounded-full border border-white sm:h-7 sm:w-7"
                    src="https://i.pravatar.cc/40?img=11"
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
      <LetsTalkCTA />
      <Footer />
    </>
  );
}
