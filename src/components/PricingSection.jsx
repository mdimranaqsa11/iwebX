"use client";

const pricingPlans = [
  {
    title: "Launch",
    price: "$999",
    description:
      "Best for startups and early-stage businesses looking to launch fast with a strong digital foundation.",
    gradient: "from-black via-neutral-900 to-neutral-800",
    features: [
      "Brand foundation (colors, typography & direction)",
      "UX/UI design for 1 high-impact page",
      "Conversion-focused layout & content flow",
      "Responsive website development",
      "Basic SEO & performance optimization",
      "Micro-interactions & subtle animations",
      "AI-ready structure for future integrations",
      "7-day post-launch support",
    ],
  },
  {
    title: "Build & Scale",
    price: "$1,999",
    description:
      "Designed for growing businesses that need scalable design, strong engineering, and future-ready technology.",
    gradient: "custom",
    features: [
      "Complete brand identity & UI system",
      "UX/UI design for full website (up to 6 pages)",
      "Custom development (Next.js / Webflow)",
      "Advanced UI motion & page transitions",
      "AI-ready architecture (chatbots / automation)",
      "SaaS-friendly & scalable code structure",
      "SEO, performance & accessibility optimization",
      "Priority build support + 14-day post-launch support",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="bg-white py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center sm:mb-16 md:mb-20 lg:mb-24">
          <h2 className="text-3xl font-semibold text-black sm:text-4xl md:text-5xl">
            Transparent Pricing
          </h2>
          <p className="mt-4 text-sm text-neutral-600 sm:mt-6 sm:text-base">
            Simple, clear pricing designed for growing digital products.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:gap-10">
          {pricingPlans.map((plan, i) => {
            const isCustom = plan.gradient === "custom";

            return (
              <div
                key={i}
                className={`relative rounded-2xl p-8 text-white sm:rounded-3xl sm:p-10 md:p-12 lg:p-14 ${
                  !isCustom
                    ? `bg-gradient-to-br ${plan.gradient}`
                    : "backdrop-blur-xl"
                }`}
                style={
                  isCustom
                    ? {
                        backgroundColor: "var(--purple)",
                        backgroundImage:
                          "radial-gradient(circle farthest-corner at 100% 100%, black 10%, #4f47d6)",
                        filter: "drop-shadow(2px 2px 10px rgba(0,0,0,0.8))",
                      }
                    : {}
                }
              >
                {/* subtle border */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10 sm:rounded-3xl" />

                <h4 className="relative text-xs font-medium opacity-90 sm:text-sm">
                  {plan.title}
                </h4>

                <h3 className="relative mt-6 text-4xl font-semibold sm:mt-8 sm:text-5xl md:text-6xl">
                  {plan.price}
                </h3>

                <p className="relative mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-base">
                  {plan.description}
                </p>

                <div className="relative mt-8 sm:mt-10 md:mt-12">
                  <p className="mb-4 text-xs uppercase tracking-widest text-white/60 sm:mb-6">
                    {"What's"} included
                  </p>

                  <ul className="space-y-3 text-sm sm:space-y-4 sm:text-base">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 sm:gap-4">
                        <span className="text-base leading-none sm:text-lg">
                          +
                        </span>
                        <span className="text-white/90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
