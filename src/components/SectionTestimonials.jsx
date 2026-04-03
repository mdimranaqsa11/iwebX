"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const testimonials = [
  {
    brand: "GCIMS, South Africa",
    text: "Iwebx helped us design and launch a high-trust medical education platform. Course discovery, enrollment, and payment flow were executed perfectly.",
    image: "📚",
  },
  {
    brand: "Essar Global Institute, Bangladesh",
    text: "For our cosmetology and skin-care courses, Iwebx delivered a premium website that truly reflects our brand authority and boosted course sales significantly.",
    image: "✨",
  },
  {
    brand: "Swisslab, India",
    text: "We partnered with Iwebx to build our diagnostic test booking platform. The experience was seamless, fast, and conversion-focused. Patients now book tests effortlessly online.",
    image: "🧬",
  },
];

const FlipCard = ({ item, index, shouldFlip }) => {
  return (
    <div className="h-80 w-full" style={{ perspective: "1200px" }}>
      <motion.div
        initial={false}
        animate={{ rotateY: shouldFlip ? 180 : 0 }}
        transition={{
          duration: 0.8,
          type: "spring",
          stiffness: 100,
          damping: 15,
          delay: shouldFlip ? index * 0.2 : 0,
        }}
        style={{
          transformStyle: "preserve-3d",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Front - Review Card */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            position: "absolute",
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
          }}
          className="bnw-grid-1 relative flex flex-col justify-center rounded-2xl border border-white/40 px-6 py-8 text-white backdrop-blur-xl sm:px-8 sm:py-10 md:px-10 md:py-12"
        >
          {/* Quote */}
          <p className="mb-6 text-center text-sm leading-relaxed text-white/90 sm:mb-8 sm:text-base md:mb-10">
            {item.text}
          </p>

          {/* Brand */}
          <p className="text-center text-sm font-medium tracking-wide">
            {item.brand}
          </p>
        </div>

        {/* Back - Image Card */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            position: "absolute",
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
          }}
          className="bnw-grid-1 relative flex flex-col justify-center items-center rounded-2xl border border-white/40 px-6 py-8 text-white backdrop-blur-xl sm:px-8 sm:py-10 md:px-10 md:py-12"
        >
          {/* Large Image/Logo */}
          <div className="text-7xl sm:text-8xl md:text-9xl mb-4">
            {item.image}
          </div>

          {/* Brand name */}
          <p className="text-center text-base font-medium tracking-wide">
            {item.brand}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const SectionTestimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [shouldFlip, setShouldFlip] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setShouldFlip(true);
      }, 2000); // 0.5 second delay
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section
      ref={ref}
      className="relative bg-white py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Heading */}
        <h3 className="mb-12 text-base font-medium text-black sm:mb-14 sm:text-lg md:mb-16 md:text-xl lg:mb-20">
          Trusted by Healthcare & Education Brands
        </h3>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {testimonials.map((item, index) => (
            <FlipCard
              key={index}
              item={item}
              index={index}
              shouldFlip={shouldFlip}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionTestimonials;
