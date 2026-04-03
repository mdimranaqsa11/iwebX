"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroAnimation() {
  const heroRef = useRef(null);
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);
  const blurRef = useRef(null);
  const textHeroRef = useRef(null);
  const botContentRef = useRef(null);
  const heroTitleRef = useRef(null);

  // GSAP animations for hero section
  useEffect(() => {
    if (
      !heroRef.current ||
      !imageContainerRef.current ||
      !blurRef.current ||
      !textHeroRef.current ||
      !botContentRef.current ||
      !heroTitleRef.current
    ) {
      return;
    }

    let ctx;

    const initAnimations = () => {
      ctx = gsap.context(() => {
        // Timeline for scroll animations
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=150%", // Increased scroll range for smoother animation
            scrub: 1,
            invalidateOnRefresh: true,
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
    };

    initAnimations();

    return () => {
      // Cleanup
      if (ctx) {
        ctx.revert();
      }

      // Kill all ScrollTriggers
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars && trigger.vars.trigger === heroRef.current) {
          trigger.kill(true);
        }
      });
    };
  }, []);

  return (
    <div className="hero-site min-h-[250vh]" ref={heroRef}>
      <div className="generalcontainer sticky top-0 h-screen overflow-hidden">
        <section className="herosite h-full">
          <div
            className="hero-imagecontainer sm:pt-0 pt-18"
            ref={imageContainerRef}
          >
            <Image
              ref={imageRef}
              src="/images/hero-image2.png"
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
                A decade of building intelligent digital products with founders
                worldwide.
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
  );
}
