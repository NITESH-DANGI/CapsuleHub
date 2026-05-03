"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles, Crown } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started with CapsuleHub.",
    features: [
      { text: "50 capsules per month", included: true },
      { text: "AI summaries", included: true },
      { text: "Smart auto-tags", included: true },
      { text: "Chrome extension", included: true },
      { text: "Unlimited capsules", included: false },
      { text: "Team sync & sharing", included: false },
      { text: "Priority support", included: false },
      { text: "API access", included: false },
    ],
    cta: "Install Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "For power users and teams who save everything.",
    features: [
      { text: "Unlimited capsules", included: true },
      { text: "Advanced AI summaries", included: true },
      { text: "Smart auto-tags", included: true },
      { text: "Chrome extension", included: true },
      { text: "Team sync & sharing", included: true },
      { text: "Priority support", included: true },
      { text: "API access", included: true },
      { text: "Custom integrations", included: true },
    ],
    cta: "Start Pro Trial",
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-capsule-white relative">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #0F2D6B 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-electric-blue/10 text-electric-blue rounded-full text-sm font-semibold mb-4">
            Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Start free, <span className="gradient-text">scale when ready</span>
          </h2>
          <p className="mt-4 text-lg text-capsule-gray-dark max-w-2xl mx-auto">
            No credit card required. Upgrade anytime to unlock unlimited capsules and team features.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-navy-900 text-white border-2 border-electric-blue/30 shadow-2xl"
                  : "bg-white text-navy-900 border border-gray-200 shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-electric-blue to-indigo-500 text-white text-xs font-bold rounded-full shadow-lg">
                    <Crown className="w-3.5 h-3.5" />
                    RECOMMENDED
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  {plan.highlighted && <Sparkles className="w-5 h-5 text-electric-blue-light" />}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-5xl font-extrabold tracking-tight">{plan.price}</span>
                  <span className={`text-sm ${plan.highlighted ? "text-capsule-gray" : "text-capsule-gray-dark"}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`text-sm ${plan.highlighted ? "text-capsule-gray" : "text-capsule-gray-dark"}`}>
                  {plan.description}
                </p>
              </div>

              {/* Features list */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    {feature.included ? (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.highlighted ? "bg-green-500/20" : "bg-green-100"
                      }`}>
                        <Check className={`w-3 h-3 ${plan.highlighted ? "text-green-400" : "text-green-600"}`} />
                      </div>
                    ) : (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.highlighted ? "bg-white/5" : "bg-gray-100"
                      }`}>
                        <X className={`w-3 h-3 ${plan.highlighted ? "text-white/20" : "text-gray-300"}`} />
                      </div>
                    )}
                    <span className={`text-sm ${
                      feature.included
                        ? plan.highlighted ? "text-white/90" : "text-navy-900"
                        : plan.highlighted ? "text-white/30" : "text-gray-400"
                    }`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer ${
                  plan.highlighted
                    ? "bg-electric-blue hover:bg-electric-blue-light text-white glow-blue hover:glow-blue-intense"
                    : "bg-navy-900 hover:bg-navy-800 text-white"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
