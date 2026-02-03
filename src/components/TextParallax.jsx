"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import Lenis from "lenis";

function TextParallax() {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const lenis = new Lenis({ smooth: true });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-10 md:py-16 lg:py-28">
      <div
        ref={container}
        className="space-y-10 sm:space-y-12 md:space-y-14 lg:space-y-16"
      >
        <Slide
          direction="left"
          left="-40%"
          progress={scrollYProgress}
          start="We build"
          end="digital experiences that grow brands"
          video="/videos/loop2.mp4"
        />

        <Slide
          direction="right"
          left="-25%"
          progress={scrollYProgress}
          start="Design and technology"
          end="built for real results"
          video="/videos/loop.mp4"
        />
      </div>
    </section>
  );
}

export default TextParallax;

/* ---------------- SLIDE ---------------- */

const Slide = ({ direction, left, progress, start, end, video }) => {
  const dir = direction === "left" ? -1 : 1;
  const translateX = useTransform(progress, [0, 1], [160 * dir, -160 * dir]);

  return (
    <motion.div
      style={{ x: translateX, left }}
      className="relative flex items-center whitespace-nowrap"
    >
      <Phrase start={start} end={end} src={video} />
      <Phrase start={start} end={end} src={video} />
    </motion.div>
  );
};

/* ---------------- PHRASE ---------------- */

const Phrase = ({ start, end, src }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    videoRef.current?.play();
  }, []);

  return (
    <div className="flex items-center gap-6 px-4 sm:gap-8 sm:px-5 md:gap-10 md:px-6">
      {/* Start Text */}
      <p className="text-[8vw] font-semibold leading-none text-black sm:text-[7.5vw] md:text-[7vw] lg:text-[6.8vw]">
        {start}
      </p>

      {/* Video – ALWAYS in middle */}
      <span className="relative aspect-[2/1] h-[8vw] min-h-[48px] overflow-hidden rounded-full bg-black sm:h-[7.5vw] sm:min-h-[52px] md:h-[7vw] md:min-h-[54px] lg:h-[6vw] lg:min-h-[56px]">
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          autoPlay
          playsInline
          className="h-full w-full object-cover"
        />
      </span>

      {/* End Text */}
      <p className="text-[8vw] font-semibold leading-none text-black sm:text-[7.5vw] md:text-[7vw] lg:text-[6.8vw]">
        {end}
      </p>
    </div>
  );
};
