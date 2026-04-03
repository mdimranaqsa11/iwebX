"use client";

import Navigation from "@/components/Navigation";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Expertise from "@/components/Expertise";
import SectionTestimonials from "@/components/SectionTestimonials";
import PricingSection from "@/components/PricingSection";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import LetsTalkCTA from "@/components/LetsTalkCTA";
import Footer from "@/components/Footer";
import TextParallax from "@/components/TextParallax";
import HeroAnimation from "@/components/HeroAnimation";
import CollaborationSection from "@/components/CollaborationSection";

export default function Home() {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <>
      <Navigation />

      {/* HERO SECTION - GSAP Animation Component */}
      <HeroAnimation />

      {/* SECTION 1 & 2 WITH PARALLAX */}
      <div ref={container} className="relative bg-black">
        <Section1 scrollYProgress={scrollYProgress} />
        <Section2 scrollYProgress={scrollYProgress} />
      </div>

      {/* OTHER SECTIONS */}
      <Expertise />
      <TextParallax />
      <SectionTestimonials />
      <PricingSection />
      <WhyWorkWithUs />
      <CollaborationSection />
      <LetsTalkCTA />
      <Footer />
    </>
  );
}

// Section 1 - Black Background
const Section1 = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -5]);

  return (
    <motion.div
      style={{ scale, rotate }}
      className="sticky top-0 sm:h-[40vh] h-[50vh] bg-black"
    ></motion.div>
  );
};

// Section 2 - White Profile Section
const Section2 = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className="flex items-center bg-white"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-12">
        {/* Top label */}
        <p className="mb-10 text-base font-medium tracking-wide text-black sm:mb-12 sm:text-lg md:mb-16 md:text-xl">
          Profile
        </p>

        {/* Main heading - Responsive text sizing */}
        <h2 className="max-w-7xl text-xl font-bold leading-tight sm:text-2xl md:text-3xl lg:text-4xl xl:text-[3vw]">
          At iWebX, we design and build future-ready digital products with clean
          UI, strong engineering, and smart technology.
        </h2>

        {/* Bottom content */}
        <div className="mt-12 grid grid-cols-1 gap-8 font-light sm:mt-16 sm:gap-10 md:mt-20 md:grid-cols-2 md:gap-12 lg:mt-24 lg:gap-16">
          <p className="max-w-md text-sm leading-relaxed text-black/90 sm:text-base md:text-lg lg:text-xl">
            From day one, iWebX has focused on building clean, scalable digital
            products that solve real business problems. We combine modern
            design, strong engineering, and AI to create work that lasts.
          </p>

          <p className="max-w-md text-sm leading-relaxed text-black/80 sm:text-base md:text-lg lg:text-xl">
            We work closely with startups and growing businesses to design and
            develop websites, apps, and intelligent solutions that are built for
            long-term growth.
          </p>
        </div>
      </div>
    </motion.section>
  );
};
