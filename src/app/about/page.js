"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import TeamSection from "@/components/TeamSection";
import TextParallax from "@/components/TextParallax";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import LetsTalkCTA from "@/components/LetsTalkCTA";
import Footer from "@/components/Footer";
import NavigationWhite from "@/components/Navigation2";

export default function About() {
  return (
    <>
      <NavigationWhite />

      <section className="bg-white text-black">
        {/* HERO SECTION */}
        <div className="mx-auto px-4 pb-8 pt-32 sm:px-6 sm:pb-12 sm:pt-36 md:px-10 md:pb-16 md:pt-40 lg:pt-48">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl font-bold leading-none tracking-tight text-indigo-600 sm:text-6xl md:text-7xl lg:text-8xl xl:text-[140px]"
          >
            About
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 max-w-2xl text-base text-gray-600 sm:mt-6 sm:text-lg md:text-xl"
          >
            Discover our journey, values, and the passionate team behind iwebx
          </motion.p>
        </div>

        {/* FULL WIDTH IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto h-[300px] w-full px-4 sm:h-[400px] sm:px-6 md:h-[500px] md:px-10 lg:h-[600px] xl:h-[700px]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-2xl">
            <Image
              src="/images/modern-equipped-computer-lab.jpg"
              alt="Modern equipped computer lab showcasing our workspace"
              fill
              priority
              sizes="100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:px-10 md:py-24 lg:py-32"
        >
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
                Hum innovative digital solutions provide karte hain jo
                businesses ko transform karte hain. Humara mission hai
                cutting-edge technology aur creative excellence ke through
                exceptional results deliver karna.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
                Our Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
                Ek aisa digital ecosystem create karna jahan innovation aur
                quality mile. Hum chahte hain ki har client ke saath long-term
                partnership build karein aur unki success mein contribute
                karein.
              </p>
            </div>
          </div>
        </motion.div>

        <TextParallax />
        <TeamSection />
        <WhyWorkWithUs />
        <LetsTalkCTA />
        <Footer />
      </section>
    </>
  );
}
