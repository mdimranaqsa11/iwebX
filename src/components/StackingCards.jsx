"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

function SeriousBusinessCards() {
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = gsap.utils.toArray(".stack-card");

    // INITIAL STATE
    cards.forEach((card, index) => {
      if (index === 0) {
        gsap.set(card, {
          yPercent: 0,
          scale: 1,
          rotation: 0,
        });
      } else {
        gsap.set(card, {
          yPercent: 100,
          scale: 0.95,
          rotation: -2,
        });
      }
    });

    // CREATE TIMELINE with smooth entry
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".cards-wrapper",
        start: "top 20%", // Start animation when section is 20% into viewport (SMOOTH ENTRY FIX)
        end: `+=${window.innerHeight * 2.5}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true, // Recalculates on window resize
      },
    });

    // ANIMATE EACH CARD
    cards.forEach((card, index) => {
      if (index > 0) {
        tl.to(
          card,
          {
            yPercent: 0,
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          index * 0.6,
        );
      }
    });

    // CLEANUP
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* PINNED CARDS SECTION */}
      <div className="cards-wrapper relative min-h-screen bg-white">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          {/* FULL WIDTH CONTAINER */}
          <div className="relative w-full h-full">
            {/* CARD 1 - VISUAL IDENTITY (Cream/Beige) */}
            <div className="stack-card absolute inset-0 overflow-hidden">
              <div className="h-full bg-gradient-to-br from-amber-50 via-stone-100 to-amber-100 p-8 md:p-16 lg:p-24 flex flex-col justify-between">
                {/* Top Section */}
                <div>
                  <p className="text-xs md:text-sm text-gray-500 font-medium mb-4">
                    Lets work
                  </p>
                  <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold text-black leading-none">
                    Visual Identity
                  </h2>
                </div>

                {/* Bottom Section */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-end">
                  <div>
                    <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6">
                      Our visual identity services blend innovation and
                      creativity to deliver exceptional brand experiences that
                      stand out.
                    </p>
                    <div className="space-y-1 text-sm md:text-base text-gray-600">
                      <p>Brand Strategy</p>
                      <p>Logo Design</p>
                      <p>Brand Guidelines</p>
                      <p>Visual Systems</p>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="hidden md:block">
                    <div className="bg-white rounded-2xl p-6 shadow-2xl">
                      <img
                        src="https://img.freepik.com/free-photo/modern-office-desk-composition-with-technological-device_23-2147916743.jpg"
                        alt="Visual Identity"
                        className="w-full h-80 lg:h-96 object-cover rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 2 - WEBSITE (Yellow/Orange) */}
            <div className="stack-card absolute inset-0 overflow-hidden">
              <div className="h-full bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-400 p-8 md:p-16 lg:p-24 flex flex-col justify-between">
                {/* Top Section */}
                <div>
                  <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold text-black leading-none">
                    Website
                  </h2>
                </div>

                {/* Bottom Section */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-end">
                  <div>
                    <p className="text-base md:text-lg lg:text-xl text-gray-900 leading-relaxed mb-6">
                      Our website design services blend innovation and
                      creativity to deliver exceptional digital experiences.
                    </p>
                    <div className="space-y-1 text-sm md:text-base text-gray-800">
                      <p>UX Design</p>
                      <p>Website Design</p>
                      <p>Responsive Design</p>
                      <p>Web Development</p>
                    </div>
                  </div>

                  {/* Image Grid - Architecture Style */}
                  <div className="hidden md:block">
                    <div className="bg-gray-800 rounded-2xl p-4 shadow-2xl">
                      <div className="grid grid-cols-3 gap-3">
                        <img
                          src="https://img.freepik.com/free-photo/modern-residential-district-with-green-roof-balcony-generated-by-ai_188544-10276.jpg"
                          alt="Architecture 1"
                          className="aspect-square object-cover rounded-lg col-span-2"
                        />
                        <img
                          src="https://img.freepik.com/free-photo/modern-office-building-from-low-angle-shot_23-2148915141.jpg"
                          alt="Architecture 2"
                          className="aspect-square object-cover rounded-lg"
                        />
                        <img
                          src="https://img.freepik.com/free-photo/architectural-design-amphitheater_23-2150847267.jpg"
                          alt="Architecture 3"
                          className="aspect-square object-cover rounded-lg"
                        />
                        <img
                          src="https://img.freepik.com/free-photo/glass-architecture-background-office-building_23-2148916073.jpg"
                          alt="Architecture 4"
                          className="aspect-square object-cover rounded-lg col-span-2"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 3 - PRODUCT (Black/Dark) */}
            <div className="stack-card absolute inset-0 overflow-hidden">
              <div className="h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 md:p-16 lg:p-24 flex flex-col justify-between">
                {/* Top Section */}
                <div>
                  <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold text-white leading-none">
                    Product
                  </h2>
                </div>

                {/* Bottom Section */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-end">
                  <div>
                    <p className="text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed mb-6">
                      Our product design services focus on creating intuitive
                      and aesthetically pleasing products that resonate with
                      your audience.
                    </p>
                    <div className="space-y-1 text-sm md:text-base text-gray-400">
                      <p>UX Design</p>
                      <p>User Testing</p>
                      <p>Prototyping</p>
                      <p>UI Design</p>
                      <p>App Design</p>
                      <p>Interaction Design</p>
                    </div>
                  </div>

                  {/* Phone Mockups with Real Images */}
                  <div className="hidden md:flex justify-center items-center">
                    <div className="relative">
                      {/* Main Phone - Blue with Image */}
                      <div className="w-56 h-[28rem] bg-gradient-to-br from-blue-600 to-blue-700 rounded-[3rem] shadow-2xl overflow-hidden transform rotate-12 border-8 border-gray-900">
                        <img
                          src="https://img.freepik.com/free-psd/gradient-mobile-phone-screen-mockup_23-2150684163.jpg"
                          alt="App Screen 1"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Second Phone - White with Image */}
                      <div className="absolute -bottom-10 -right-10 w-48 h-96 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-8 border-gray-800">
                        <img
                          src="https://img.freepik.com/free-psd/perspective-mobile-phone-screen-mockup_23-2150684164.jpg"
                          alt="App Screen 2"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* EXTRA CONTENT AFTER CARDS (for natural scrolling) */}
      <div className="min-h-screen bg-white"></div>
    </div>
  );
}

export default SeriousBusinessCards;
