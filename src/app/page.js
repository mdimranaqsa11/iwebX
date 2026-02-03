"use client";

import Navigation from "@/components/Navigation";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useScroll, useTransform, motion } from "framer-motion";
import Expertise from "@/components/Expertise";
import SectionTestimonials from "@/components/SectionTestimonials";
import PricingSection from "@/components/PricingSection";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import LetsTalkCTA from "@/components/LetsTalkCTA";
import Footer from "@/components/Footer";
import TextParallax from "@/components/TextParallax";
import ProjectCard from "@/components/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);
  const blurRef = useRef(null);
  const textHeroRef = useRef(null);
  const botContentRef = useRef(null);
  const heroTitleRef = useRef(null);
  const container = useRef(null);
  const lenisRef = useRef(null);

  // Lenis initialization with optimized settings
  useEffect(() => {
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
      lerp: 0.1,
      wheelMultiplier: 1,
      infinite: false,
    });

    // Lenis RAF loop
    function raf(time) {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync with ScrollTrigger
    lenisRef.current.on("scroll", ScrollTrigger.update);

    // Recalculate on resize with debounce
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
    };
    window.addEventListener("resize", handleResize);

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisRef.current?.destroy();
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
    };
  }, []);

  // GSAP animations for hero section
  useEffect(() => {
    if (!heroRef.current) return;

    // Wait for component to fully mount
    const initAnimations = () => {
      const ctx = gsap.context(() => {
        // Kill any existing ScrollTriggers on this element
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.vars.trigger === heroRef.current) {
            trigger.kill();
          }
        });

        // Timeline for scroll animations
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Ensure smooth updates
              if (self.progress === 1) {
                gsap.set([textHeroRef.current, botContentRef.current], {
                  opacity: 0,
                });
              }
            },
          },
        });

        // 1. Background purple to black transition
        tl.to(
          imageContainerRef.current,
          {
            backgroundColor: "#000000",
            duration: 1,
            ease: "none",
          },
          0,
        );

        // 2. Blur effect fade out
        tl.to(
          blurRef.current,
          {
            opacity: 0,
            duration: 1,
            ease: "none",
          },
          0,
        );

        // 3. Fade out heading-8, services, and bottom content
        tl.to(
          textHeroRef.current,
          {
            opacity: 0,
            y: -30,
            duration: 0.8,
            ease: "power2.in",
          },
          0.5,
        );

        tl.to(
          botContentRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.in",
          },
          0.5,
        );

        // 4. Zoom out and fade out "Iwebx" title
        tl.to(
          heroTitleRef.current,
          {
            scale: 0.7,
            opacity: 0,
            duration: 1,
            ease: "power2.in",
          },
          1.2,
        );
      }, heroRef);

      return ctx;
    };

    // Delay initialization slightly to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      const ctx = initAnimations();
      return () => {
        if (ctx) ctx.revert();
      };
    }, 100);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <>
      <Navigation />
      {/* HERO SECTION */}
      <div className="hero-site" ref={heroRef}>
        <div className="generalcontainer">
          <section className="herosite">
            <div className="hero-imagecontainer" ref={imageContainerRef}>
              <Image
                ref={imageRef}
                src="/images/hero-image.png"
                alt="HeroPhotography"
                className="imagehero"
                width={1920}
                height={1080}
                priority
              />
              <div className="blurelipse" ref={blurRef}></div>
            </div>

            <div className="herotitle" ref={heroTitleRef}>
              <h1 className="font-bold">iwebx</h1>
            </div>

            <div className="hero-bot-content" ref={botContentRef}>
              <div className="firstdiv">
                <p className="text-sm text-white text-center sm:text-base md:text-lg lg:text-xl">
                  A decade of building intelligent digital products with
                  founders worldwide.
                </p>
              </div>
            </div>

            <div className="texthero" ref={textHeroRef}>
              <div className="creditsregister">
                <div className="heading-8 text-sm md:text-2xl mt-[-55px] md:mt-[-0px]">
                  Design Studio®
                </div>
              </div>
              <div className="contentservices text-white">
                <div className="service text-xs sm:text-sm md:text-base lg:text-lg">
                  UX/UI Design
                </div>
                <div className="service text-xs sm:text-sm md:text-base lg:text-lg">
                  Development
                </div>
                <div className="service text-xs sm:text-sm md:text-base lg:text-lg">
                  Management
                </div>
                <div className="service text-xs sm:text-sm md:text-base lg:text-lg">
                  AI Product
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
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
      className="sticky top-0 h-screen bg-black"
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
