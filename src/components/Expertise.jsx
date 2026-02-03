"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

export default function Expertise() {
  const videoRefs = useRef([]);

  // Video data array with headings

  const expertiseData = [
    {
      id: 1,
      title: "E-commerce",
      subtitle: "Digital Commerce",
      description:
        "Crafting seamless shopping experiences that convert visitors into loyal customers.",
      videoUrl: "/videos/Strategy_New.mp4",
    },
    {
      id: 2,
      title: "SaaS Platforms",
      subtitle: "Product Design",
      description:
        "Building intuitive software solutions that empower businesses with scalable platforms.",
      videoUrl: "/videos/Product_Low.mp4",
    },
    {
      id: 3,
      title: "Brand Identity",
      subtitle: "Visual Systems",
      description:
        "Developing distinctive brand ecosystems that resonate deeply in competitive markets.",
      videoUrl: "/videos/Website_Low.mp4",
    },
    {
      id: 4,
      title: "Creative Studio",
      subtitle: "Awwwards Winning",
      description:
        "Pushing boundaries with award-worthy digital experiences that blend innovation.",
      videoUrl: "/videos/one.mp4",
    },
  ];

  const handleMouseEnter = (index) => {
    if (videoRefs.current[index]) {
      videoRefs.current[index].pause();
    }
  };

  const handleMouseLeave = (index) => {
    if (videoRefs.current[index]) {
      videoRefs.current[index].play();
    }
  };

  return (
    <section className="relative  overflow-hidden bg-white py-12 text-black">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Header */}
        <div className="relative mb-10 flex flex-col items-center justify-between gap-6 sm:mb-12 sm:flex-row sm:items-start md:mb-16 lg:gap-8">
          <span className="order-2 text-xs font-light uppercase tracking-[0.2em] text-black/60 sm:order-1">
            Expertise
          </span>

          <h2 className="order-1 text-center text-3xl font-bold leading-[1.1] sm:order-2 sm:text-4xl md:text-5xl lg:text-6xl">
            Expertise speaks volumes.
          </h2>

          <span className="order-3 text-xs font-light tracking-[0.2em] text-black/40">
            2026®
          </span>
        </div>

        {/* Horizontal Auto-Scroll Container */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-4 sm:gap-5 md:gap-6 lg:gap-8"
            animate={{
              x: [0, -50 * expertiseData.length + "%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
          >
            {/* Duplicate cards for seamless loop */}
            {[...expertiseData, ...expertiseData, ...expertiseData].map(
              (item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="w-[280px] flex-shrink-0 sm:w-[320px] md:w-[400px] lg:w-[480px]"
                  onMouseEnter={() =>
                    handleMouseEnter(index % expertiseData.length)
                  }
                  onMouseLeave={() =>
                    handleMouseLeave(index % expertiseData.length)
                  }
                >
                  {/* Video Container - Wide aspect ratio for landscape videos */}
                  <div className="group relative mb-3 aspect-video w-full cursor-pointer overflow-hidden rounded-lg bg-zinc-100 sm:mb-4">
                    <video
                      ref={(el) => {
                        if (index < expertiseData.length) {
                          videoRefs.current[index] = el;
                        }
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      autoPlay
                      loop
                      muted
                      playsInline
                    >
                      <source src={item.videoUrl} type="video/mp4" />
                    </video>

                    {/* Subtle Overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/5" />
                  </div>

                  {/* Content - Compact */}
                  <div className="space-y-1.5 sm:space-y-2">
                    {/* Subtitle */}
                    <p className="text-[9px] font-light uppercase tracking-[0.25em] text-black/50 sm:text-[10px]">
                      {item.subtitle}
                    </p>

                    {/* Title */}
                    <h3 className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs font-light leading-relaxed text-black/60 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ),
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
