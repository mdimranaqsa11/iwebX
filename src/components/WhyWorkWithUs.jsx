"use client";

import Image from "next/image";
import {
  Cpu,
  Layout,
  Box,
  Sparkles,
  ShoppingCart,
  Smartphone,
  Palette,
  BookOpen,
  Zap,
} from "lucide-react";

export default function WhyWorkWithUs() {
  const services = [
    {
      title: "AI Solutions",
      desc: "Smart automation, chatbots & AI integrations",
      icon: <Cpu size={20} />,
      color: "from-blue-500/20 to-blue-600/20",
    },
    {
      title: "Web Development",
      desc: "Fast, scalable & conversion-focused websites",
      icon: <Layout size={20} />,
      color: "from-purple-500/20 to-purple-600/20",
    },
    {
      title: "Product Design",
      desc: "UX/UI systems built for real users",
      icon: <Box size={20} />,
      color: "from-pink-500/20 to-pink-600/20",
    },
    {
      title: "SaaS Ready",
      desc: "Architecture built to scale with your product",
      icon: <Sparkles size={20} />,
      color: "from-amber-500/20 to-amber-600/20",
    },
    {
      title: "E-Commerce",
      desc: "Conversion-optimized online stores & payments",
      icon: <ShoppingCart size={20} />,
      color: "from-green-500/20 to-green-600/20",
    },
    {
      title: "Mobile Apps",
      desc: "iOS & Android native & cross-platform solutions",
      icon: <Smartphone size={20} />,
      color: "from-cyan-500/20 to-cyan-600/20",
    },
    {
      title: "Brand Identity",
      desc: "Logo design, brand guidelines & visual systems",
      icon: <Palette size={20} />,
      color: "from-red-500/20 to-red-600/20",
    },
    {
      title: "CMS Solutions",
      desc: "Headless & managed content platforms",
      icon: <BookOpen size={20} />,
      color: "from-indigo-500/20 to-indigo-600/20",
    },
  ];

  return (
    <section className="relative bg-white py-12 sm:py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="mb-8 sm:mb-12 md:mb-16 lg:mb-20 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black tracking-tight leading-tight">
            Why Work With <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              iWebX
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-2">
            We combine cutting-edge technology with creative excellence to
            transform your vision into reality
          </p>
        </div>

        {/* MAIN GRID - 2 COLUMNS */}
        <div className="grid gap-4 sm:gap-6 md:gap-8 md:grid-cols-[2fr_1fr] mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          {/* LEFT CARD - HERO SERVICES */}
          <div
            className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 lg:p-14 text-white overflow-hidden group"
            style={{
              backgroundImage:
                "radial-gradient(circle farthest-corner at 100% 100%, #4f47d6 0%, #1e1b4b 80%)",
            }}
          >
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            <div className="relative z-20">
              <h3 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight">
                Built for modern growth
              </h3>

              <p className="mt-3 sm:mt-4 md:mt-6 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed text-white/90">
                iWebX helps startups and growing teams build scalable digital
                products by combining design, engineering, and AI. {"We're"} not
                just {"builders—we're"} your growth partners.
              </p>

              {/* FEATURE CARDS GRID */}
              <div className="mt-6 sm:mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {services.slice(0, 4).map((item, i) => (
                  <div
                    key={i}
                    className="group/card rounded-xl sm:rounded-2xl border border-white/15 bg-white/8 backdrop-blur-xl p-4 sm:p-5 md:p-6 hover:bg-white/12 transition-all duration-300 hover:border-white/30 hover:-translate-y-1"
                  >
                    <div className="mb-2 sm:mb-3 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-white/20 group-hover/card:bg-white/25 transition-colors">
                      {item.icon}
                    </div>
                    <h4 className="text-xs sm:text-sm font-semibold group-hover/card:text-white transition-colors">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-white/70 group-hover/card:text-white/80 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CARD - FOUNDER */}
          <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 sm:p-6 md:p-8 text-white overflow-hidden border border-slate-700/50 group">
            {/* Background glow */}
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500" />
            </div>

            <div className="relative z-10">
              <h4 className="mb-3 sm:mb-4 md:mb-6 text-lg sm:text-2xl font-bold flex items-center gap-2">
                <Zap size={20} className="text-yellow-400 sm:w-6 sm:h-6" />
                Founder & CEO
              </h4>

              <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-slate-700/50 group-hover:border-slate-600 transition-colors">
                <Image
                  src="/images/WhatsApp Image 2026-01-29 at 7.49.22 AM.jpeg"
                  alt="Founder"
                  width={600}
                  height={400}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="mt-4 sm:mt-5 md:mt-6 flex items-center gap-2 sm:gap-3 rounded-full bg-white/10 px-3 sm:px-4 py-2 sm:py-2.5 backdrop-blur-lg border border-white/10">
                <div className="flex -space-x-2.5 sm:-space-x-3">
                  <img
                    className="h-6 w-6 sm:h-8 sm:w-8 rounded-full border-2 border-slate-800"
                    src="https://i.pravatar.cc/40?img=1"
                    alt="Team member 1"
                  />
                  <img
                    className="h-6 w-6 sm:h-8 sm:w-8 rounded-full border-2 border-slate-800"
                    src="https://i.pravatar.cc/40?img=2"
                    alt="Team member 2"
                  />
                  <img
                    className="h-6 w-6 sm:h-8 sm:w-8 rounded-full border-2 border-slate-800"
                    src="https://i.pravatar.cc/40?img=3"
                    alt="Team member 3"
                  />
                </div>
                <span className="text-xs sm:text-sm font-medium text-white/90">
                  Built with growing teams
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* EXTENDED SERVICES GRID - FULL WIDTH */}
        <div className="mb-10 sm:mb-12 md:mb-16 lg:mb-20">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-5 sm:mb-6 md:mb-8">
            Our Complete Service Suite
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {services.slice(4).map((item, i) => (
              <div
                key={i}
                className={`group relative rounded-xl sm:rounded-2xl border border-slate-200 bg-gradient-to-br ${item.color} p-4 sm:p-5 md:p-6 hover:shadow-lg hover:border-slate-300 transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="mb-3 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-white/30 text-slate-700 group-hover:bg-white/50 transition-colors">
                  {item.icon}
                </div>
                <h4 className="font-semibold text-slate-900 group-hover:text-slate-900 text-xs sm:text-sm md:text-base">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 group-hover:text-slate-700 leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-3 sm:mt-4 h-1 w-0 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA SECTION */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 p-6 sm:p-8 md:p-10 lg:p-12 text-white text-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-white/90 max-w-2xl mx-auto mb-5 sm:mb-6 md:mb-8 px-2">
            {"Let's"} talk about your project and find the perfect solution to
            accelerate your growth.
          </p>
          <button className="inline-block bg-white text-purple-600 font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:bg-white/90 transition-colors shadow-lg hover:shadow-xl text-sm sm:text-base">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
