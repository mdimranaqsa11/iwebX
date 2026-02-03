"use client";
import Link from "next/link";

export default function LetsTalkCTA() {
  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden sm:min-h-[70vh] md:min-h-[80vh] lg:min-h-screen">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(180deg, #4f47d6, #201919)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center sm:px-6 md:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl xl:text-[96px]">
          Let&apos;s Talk
        </h1>

        <Link
          href={"/contact"}
          className="mt-8 rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition hover:scale-105 hover:bg-white/90 sm:mt-10 sm:px-10 sm:py-4 md:text-base"
        >
          Start
        </Link>
      </div>
    </section>
  );
}
