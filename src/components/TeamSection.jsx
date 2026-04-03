"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const team = [
  {
    name: "Imran Ansari",
    role: "Founder & CEO",
    image: "/images/WhatsApp Image 2026-03-15 at 1.38.50 PM.jpeg",
    align: "left",
  },
  {
    name: "Salman Qureshi",
    role: "Technical Manager",
    image: "/images/WhatsApp Image 2026-03-15 at 10.17.58 PM.jpeg",
    align: "right",
  },
  {
    name: "Waquar Ahmad, ( Moscow Russia )",
    role: "International Coordinator, +79998511786",
    image: "/images/Waquar-Ahmad.jpeg",
    align: "left",
  },
  {
    name: "Nadeem Ansari",
    role: "Business Marketing Head",
    image: "/images/WhatsApp Image 2026-03-28 at 11.32.55 PM.jpeg",
    align: "right",
  },
];

function TeamMember({ member, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: member.align === "right" ? 100 : -100 }}
      animate={
        isInView
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: member.align === "right" ? 100 : -100 }
      }
      transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`flex w-full ${
        member.align === "right"
          ? "justify-start md:justify-end"
          : "justify-start"
      }`}
    >
      <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg">
        {/* IMAGE Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={
            isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }
          }
          transition={{ duration: 0.6, delay: 0.4 }}
          className="group relative aspect-[3/4] w-full overflow-hidden bg-gray-100 shadow-lg transition-all duration-300 hover:shadow-2xl sm:aspect-[4/5]"
        >
          <Image
            src={member.image}
            alt={`${member.name} - ${member.role}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            priority={index === 0}
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </motion.div>

        {/* TEXT Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-4 space-y-2 sm:mt-6"
        >
          <h3 className="text-lg font-semibold tracking-wide text-gray-900 sm:text-xl md:text-2xl">
            {member.name}
          </h3>
          <p className="text-sm font-medium uppercase tracking-widest text-gray-600 sm:text-base">
            {member.role}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-50px" });

  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: -50 }}
          animate={
            isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -50 }
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12 text-center sm:mb-16 md:mb-20 lg:mb-24"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isHeaderInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl"
          >
            Our Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isHeaderInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-4 text-base text-gray-600 sm:text-lg"
          >
            Meet the people behind our success
          </motion.p>
        </motion.div>

        {/* Team Members */}
        <div className="space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-32">
          {team.map((member, index) => (
            <TeamMember key={index} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
