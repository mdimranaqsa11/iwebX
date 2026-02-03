"use client";

import Footer from "@/components/Footer";
import LetsTalkCTA from "@/components/LetsTalkCTA";
import NavigationWhite from "@/components/Navigation2";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import Image from "next/image";

export default function page() {
  return (
    <>
      <NavigationWhite />
      <section className="min-h-screen bg-white px-4 py-16 sm:px-6 md:px-10 lg:px-16 ">
        <div className="mx-auto max-w-7xl">
          {/* Page Title */}
          <h1 className="mb-16 mt-10 text-4xl font-normal text-black sm:mb-20 sm:text-5xl md:text-6xl lg:mb-24">
            Contact
          </h1>

          {/* Main Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* LEFT SIDE - Contact Info */}
            <div className="space-y-16 sm:space-y-20">
              {/* Founder Section */}
              <div className="space-y-4">
                <h2 className="text-2xl font-normal text-black sm:text-3xl">
                  Founder
                </h2>
                <p className="text-lg text-black sm:text-xl">+91 98-68438203</p>
                <p className="text-lg text-black sm:text-xl">
                  support@iwebx.tech
                </p>
              </div>

              {/* Co-Founder Section */}
              <div className="space-y-4">
                <h2 className="text-2xl font-normal text-black sm:text-3xl">
                  Co-Founder
                </h2>
                <p className="text-lg text-black sm:text-xl">+91 98-68438203</p>
                <p className="text-lg text-black sm:text-xl">
                  support@iwebx.tech
                </p>
              </div>

              {/* Horizontal Divider */}
              <div className="border-t-2 border-black"></div>

              {/* Address Section */}
              <div className="space-y-4">
                <h2 className="text-2xl font-normal text-black sm:text-3xl">
                  Address
                </h2>
                <p className="text-lg text-black sm:text-xl">
                  New Delhi, India
                </p>
              </div>
            </div>

            {/* RIGHT SIDE - Image */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none lg:aspect-auto lg:h-[600px]">
              <Image
                src="/images/WhatsApp Image 2026-01-29 at 7.51.46 AM.jpeg"
                alt="Contact visual"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      <WhyWorkWithUs />
      <LetsTalkCTA />
      <Footer />
    </>
  );
}
