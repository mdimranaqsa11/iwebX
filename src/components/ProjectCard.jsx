"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "GCIMS",
    image: "/images/p-1.png",
    tagBg: "bg-white",
    textColor: "text-black",
  },
  {
    id: 2,
    title: "Esaar Global Institute",
    image: "/images/p-2.png",
    tagBg: "bg-black",
    textColor: "text-white",
  },
  {
    id: 3,
    title: "skyBond",
    image: "/images/p-3.webp",
    tagBg: "bg-black",
    textColor: "text-white",
  },
  {
    id: 4,
    title: "ViteGround",
    image: "/images/p-4.webp",
    tagBg: "bg-black",
    textColor: "text-white",
  },
];

export default function ProjectCard() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".card");
      const images = gsap.utils.toArray(".card img");
      const totalCards = cards.length;

      if (!totalCards) return;

      // Initial state
      cards.forEach((card, i) => {
        gsap.set(card, {
          y: i === 0 ? "0%" : "100%",
          opacity: i === 0 ? 1 : 0,
          scale: 1,
          rotation: 0,
        });
        gsap.set(images[i], { scale: 1 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".sticky-cards",
          start: "top top",
          end: () => `+=${window.innerHeight * (totalCards - 1)}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      const mm = gsap.matchMedia();

      for (let i = 0; i < totalCards - 1; i++) {
        const position = i;
        const currentCard = cards[i];
        const currentImage = images[i];
        const nextCard = cards[i + 1];

        // Desktop animation
        mm.add("(min-width: 769px)", () => {
          tl.to(
            currentCard,
            {
              scale: 0.5,
              rotation: 10,
              opacity: 0,
              ease: "power2.inOut",
              duration: 1,
            },
            position,
          )
            .to(
              currentImage,
              {
                scale: 1.5,
                ease: "power2.inOut",
                duration: 1,
              },
              position,
            )
            .to(
              nextCard,
              {
                y: "0%",
                opacity: 1,
                ease: "power2.inOut",
                duration: 1,
              },
              position,
            );
        });

        // Mobile animation (safe + clean)
        mm.add("(max-width: 768px)", () => {
          tl.to(
            currentCard,
            {
              opacity: 0,
              ease: "power1.out",
              duration: 0.8,
            },
            position,
          )
            .to(
              currentImage,
              {
                scale: 1.05,
                ease: "power1.out",
                duration: 0.8,
              },
              position,
            )
            .to(
              nextCard,
              {
                y: "0%",
                opacity: 1,
                duration: 0.8,
                ease: "power1.out",
              },
              position,
            );
        });
      }

      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
        mm.kill();
      };
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      {/* Header */}
      <div className="px-4 py-16 sm:py-20 md:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 sm:text-base md:text-lg">
            Explore our carefully crafted digital experiences
          </p>
        </div>
      </div>

      {/* Sticky Cards */}
      <section className="sticky-cards flex min-h-screen items-center justify-center bg-white px-4 sm:px-6 md:px-10">
        <div
          className="
            relative w-full overflow-hidden rounded-xl
            h-[45vh]
            sm:h-[60vh]
            md:h-[70vh]
            lg:h-[75vh]
            xl:h-[80vh]
            sm:rounded-2xl
            md:w-4/5
            lg:w-3/4
            xl:w-2/3
          "
        >
          {projects.map((project, index) => (
            <div key={project.id} className="card absolute inset-0">
              {/* Tag */}
              <div
                className={`absolute left-3 top-3 z-10 rounded-lg px-3 py-2 shadow-lg sm:left-4 sm:top-4 sm:px-4 sm:py-2.5 ${project.tagBg}`}
              >
                <p
                  className={`text-xs font-semibold uppercase sm:text-sm ${project.textColor}`}
                >
                  {project.title}
                </p>
              </div>

              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full w-full object-contain sm:object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Spacer */}
      <div className="h-20 sm:h-28 md:h-36 bg-white" />
    </div>
  );
}
