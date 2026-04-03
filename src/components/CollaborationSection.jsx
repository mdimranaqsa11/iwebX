"use client";

import React, { useState } from "react";
import {
  Users,
  Building2,
  Code2,
  Lightbulb,
  Zap,
  Target,
  Award,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function CollaborationSection() {
  const [activeTab, setActiveTab] = useState("startups");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const collaborationTypes = {
    startups: {
      icon: <Lightbulb size={32} />,
      title: "With Startups",
      subtitle: "From Idea to Market",
      color: "from-orange-500/20 to-orange-600/20",
      borderColor: "border-orange-200",
      accentColor: "bg-orange-100",
      textColor: "text-orange-700",
      description:
        "We help early-stage startups turn innovative ideas into scalable digital products. Our collaborative approach ensures your vision is perfectly executed.",
      features: [
        "Rapid MVP development",
        "Lean architecture",
        "Growth hacking integration",
        "Funding-ready tech stack",
      ],
      benefits: [
        "Accelerated time-to-market",
        "Cost-effective solutions",
        "Scalable from day one",
        "Expert mentorship",
      ],
      process: [
        "Idea validation",
        "Technical roadmap",
        "Sprint execution",
        "Launch & iterate",
      ],
    },
    companies: {
      icon: <Building2 size={32} />,
      title: "With Companies",
      subtitle: "Enterprise Solutions",
      color: "from-blue-500/20 to-blue-600/20",
      borderColor: "border-blue-200",
      accentColor: "bg-blue-100",
      textColor: "text-blue-700",
      description:
        "Partner with us to modernize operations, build digital transformation strategies, and unlock new revenue streams.",
      features: [
        "Legacy system modernization",
        "Digital transformation",
        "Custom integrations",
        "Enterprise-grade security",
      ],
      benefits: [
        "Seamless integration",
        "Dedicated support",
        "Compliance assured",
        "Performance optimized",
      ],
      process: [
        "Requirements analysis",
        "System architecture",
        "Implementation",
        "Support & optimization",
      ],
    },
    developers: {
      icon: <Code2 size={32} />,
      title: "With Developers",
      subtitle: "Collaborative Building",
      color: "from-purple-500/20 to-purple-600/20",
      borderColor: "border-purple-200",
      accentColor: "bg-purple-100",
      textColor: "text-purple-700",
      description:
        "Join our team or work as extended tech partners. We believe in code quality, knowledge sharing, and continuous growth.",
      features: [
        "Open-source contributions",
        "Code review mentorship",
        "Advanced tech stack",
        "Learning opportunities",
      ],
      benefits: [
        "Skill development",
        "Portfolio projects",
        "Community network",
        "Flexible engagement",
      ],
      process: [
        "Technical evaluation",
        "Onboarding",
        "Collaboration",
        "Growth path",
      ],
    },
  };

  const current = collaborationTypes[activeTab];

  const handleTabChange = (key) => {
    setActiveTab(key);
    setMobileMenuOpen(false);
  };

  return (
    <section className="relative bg-white py-12 sm:py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-white pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        {/* HEADER */}
        <div className="mb-8 sm:mb-12 md:mb-16 lg:mb-20 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black tracking-tight leading-tight">
            We Collaborate
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              With Everyone
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-2">
            Whether {"you're"} a startup, established company, or talented
            developer, we work as an extension of your team to bring excellence.
          </p>
        </div>

        {/* TAB NAVIGATION - MOBILE FRIENDLY */}
        <div className="mb-8 sm:mb-12 md:mb-16">
          {/* Desktop Navigation */}
          <div className="hidden sm:flex justify-center gap-2 sm:gap-3 md:gap-4 flex-wrap">
            {Object.entries(collaborationTypes).map(([key, value]) => (
              <button
                key={key}
                onClick={() => handleTabChange(key)}
                className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 md:py-4 rounded-full font-semibold text-xs sm:text-sm md:text-base transition-all duration-300 border-2 whitespace-nowrap ${
                  activeTab === key
                    ? `${value.accentColor} ${value.textColor} border-current shadow-lg`
                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="text-base sm:text-lg md:text-xl">
                  {value.icon}
                </span>
                <span className="hidden sm:inline">{value.title}</span>
              </button>
            ))}
          </div>

          {/* Mobile Navigation - Dropdown */}
          <div className="sm:hidden relative">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl font-semibold text-sm border-2 transition-all ${
                mobileMenuOpen
                  ? `${current.accentColor} ${current.textColor} border-current`
                  : "bg-white text-gray-700 border-gray-200"
              }`}
            >
              <span className="flex items-center gap-2">
                {current.icon}
                {current.title}
              </span>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Dropdown Menu */}
            {mobileMenuOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-lg overflow-hidden z-50">
                {Object.entries(collaborationTypes).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => handleTabChange(key)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-medium transition-colors border-b border-gray-100 last:border-b-0 ${
                      activeTab === key
                        ? `${value.accentColor} ${value.textColor}`
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {value.icon}
                    {value.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MAIN CONTENT CARD */}
        <div
          className={`rounded-2xl sm:rounded-3xl border-2 ${current.borderColor} p-5 sm:p-8 md:p-10 lg:p-14 bg-gradient-to-br ${current.color} backdrop-blur-sm mb-10 sm:mb-12 md:mb-16 transition-all duration-300`}
        >
          {/* Header with Icon */}
          <div className="mb-5 sm:mb-6 md:mb-8">
            <div
              className={`${current.accentColor} ${current.textColor} w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-3 sm:mb-4`}
            >
              {current.icon}
            </div>
            <h3 className="text-xl sm:text-3xl md:text-4xl font-bold text-black mb-1 sm:mb-2">
              {current.title}
            </h3>
            <p className="text-xs sm:text-base text-gray-600 font-medium">
              {current.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-10 max-w-3xl">
            {current.description}
          </p>

          {/* THREE COLUMN LAYOUT - RESPONSIVE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {/* FEATURES */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border border-white/80 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-2 mb-4 sm:mb-5">
                <Zap
                  size={18}
                  className={`${current.textColor} flex-shrink-0`}
                />
                <h4 className="font-semibold text-black text-xs sm:text-sm md:text-base">
                  Key Features
                </h4>
              </div>
              <ul className="space-y-2 sm:space-y-3">
                {current.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 sm:gap-3 text-gray-700 text-xs sm:text-sm md:text-base"
                  >
                    <span
                      className={`${current.accentColor} ${current.textColor} rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5`}
                    >
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BENEFITS */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border border-white/80 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-2 mb-4 sm:mb-5">
                <Award
                  size={18}
                  className={`${current.textColor} flex-shrink-0`}
                />
                <h4 className="font-semibold text-black text-xs sm:text-sm md:text-base">
                  What You Get
                </h4>
              </div>
              <ul className="space-y-2 sm:space-y-3">
                {current.benefits.map((benefit, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 sm:gap-3 text-gray-700 text-xs sm:text-sm md:text-base"
                  >
                    <span
                      className={`${current.accentColor} ${current.textColor} rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5`}
                    >
                      ★
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PROCESS */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border border-white/80 hover:shadow-lg transition-all duration-300 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4 sm:mb-5">
                <Target
                  size={18}
                  className={`${current.textColor} flex-shrink-0`}
                />
                <h4 className="font-semibold text-black text-xs sm:text-sm md:text-base">
                  Our Process
                </h4>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {current.process.map((step, i) => (
                  <div key={i} className="flex items-start gap-2 sm:gap-3">
                    <div
                      className={`${current.accentColor} ${current.textColor} rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-xs font-bold`}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-gray-700 text-xs sm:text-sm md:text-base font-medium">
                        {step}
                      </p>
                      {i < current.process.length - 1 && (
                        <div className="mt-1.5 sm:mt-2 h-5 sm:h-6 border-l-2 border-gray-300" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COLLABORATION SHOWCASE */}
        <div className="mb-10 sm:mb-12 md:mb-16 lg:mb-20">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-6 sm:mb-8 text-center">
            How It Works Behind The Scenes
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {[
              {
                step: "1",
                title: "Discovery",
                description:
                  "We understand your goals, challenges, and vision.",
                icon: "🔍",
              },
              {
                step: "2",
                title: "Planning",
                description:
                  "Create a detailed roadmap and technical architecture.",
                icon: "📋",
              },
              {
                step: "3",
                title: "Execution",
                description:
                  "Build with transparency, regular updates, and collaboration.",
                icon: "⚙️",
              },
              {
                step: "4",
                title: "Success",
                description:
                  "Launch, support, and scale your solution together.",
                icon: "🚀",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative bg-gradient-to-br from-slate-50 to-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border border-slate-200 hover:shadow-lg transition-all duration-300 group"
              >
                {/* Step indicator */}
                <div className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 text-white font-bold text-xs sm:text-base mb-3 sm:mb-4">
                  {item.step}
                </div>

                <h4 className="text-sm sm:text-base md:text-lg font-semibold text-black mb-2 flex items-center gap-2">
                  <span className="text-lg sm:text-2xl">{item.icon}</span>
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                  {item.description}
                </p>

                {/* Arrow connector - hidden on mobile */}
                {i < 3 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 transform -translate-y-1/2">
                    <ArrowRight size={20} className="text-purple-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* TEAM SHOWCASE */}
        <div className="mb-10 sm:mb-12 md:mb-16 lg:mb-20 text-center">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-5 sm:mb-6">
            Meet Some of Our Collaborators
          </h3>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <div className="flex -space-x-3 sm:-space-x-4">
              {[...Array(5)].map((_, i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/120?img=${i + 1}`}
                  alt={`Collaborator ${i + 1}`}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-3 border-white shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
                  title={`Collaborator ${i + 1}`}
                />
              ))}
            </div>
            <div className="text-center sm:text-left">
              <p className="font-semibold text-black text-sm sm:text-base md:text-lg">
                500+ Happy Collaborations
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                Startups, companies & developers
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 p-6 sm:p-8 md:p-10 lg:p-12 text-white text-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
            Ready to Collaborate?
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-white/90 max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
            {"We're"} build something amazing together. Your success is our
            success.
          </p>
          <button className="inline-flex items-center gap-2 bg-white text-purple-600 font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:bg-white/90 transition-colors shadow-lg hover:shadow-xl text-sm sm:text-base">
            {"Let's"} Connect{" "}
            <ArrowRight size={16} className="hidden sm:block" />
          </button>
        </div>
      </div>
    </section>
  );
}
