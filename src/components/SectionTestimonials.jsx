"use client";

const testimonials = [
  {
    brand: "Swisslab",
    text: "We partnered with Iwebx to build our diagnostic test booking platform. The experience was seamless, fast, and conversion-focused. Patients now book tests effortlessly online.",
  },
  {
    brand: "GCIMS",
    text: "Iwebx helped us design and launch a high-trust medical education platform. Course discovery, enrollment, and payment flow were executed perfectly.",
  },
  {
    brand: "Essar Global Institute",
    text: "For our cosmetology and skin-care courses, Iwebx delivered a premium website that truly reflects our brand authority and boosted course sales significantly.",
  },
];

const SectionTestimonials = () => {
  return (
    <section className="relative bg-white py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Heading */}
        <h3 className="mb-12 text-base font-medium text-black sm:mb-14 sm:text-lg md:mb-16 md:text-xl lg:mb-20">
          Trusted by Healthcare & Education Brands
        </h3>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="
                bnw-grid-1
                relative
                flex
                min-h-[280px]
                flex-col
                justify-center
                rounded-2xl
                border
                border-white/40
                px-6
                py-8
                text-white
                backdrop-blur-xl
                sm:min-h-[300px]
                sm:px-8
                sm:py-10
                md:min-h-[320px]
                md:rounded-[20px]
                md:px-10
                md:py-12
              "
            >
              {/* Quote */}
              <p className="mb-6 text-center text-sm leading-relaxed text-white/90 sm:mb-8 sm:text-base md:mb-10">
                {item.text}
              </p>

              {/* Brand */}
              <p className="text-center text-sm font-medium tracking-wide sm:text-base">
                {item.brand}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionTestimonials;
