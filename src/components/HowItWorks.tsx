"use client";

import { motion } from "framer-motion";
import { MousePointerClick, Save, Zap } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MousePointerClick,
    title: "Select Text",
    description: "Highlight any text on a webpage. The CapsuleHub icon appears instantly — one click to capture.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    number: "02",
    icon: Save,
    title: "Save It",
    description: "Your selected snippet is saved to your personal capsule collection in the cloud — organized and searchable.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    number: "03",
    icon: Zap,
    title: "AI Tags It",
    description: "Our AI auto-generates a summary, adds smart tags, and categorizes it — zero manual effort.",
    color: "from-violet-500 to-pink-500",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-electric-blue/10 text-electric-blue rounded-full text-sm font-semibold mb-4">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Three steps to <span className="gradient-text">never forget</span>
          </h2>
          <p className="mt-4 text-lg text-capsule-gray-dark max-w-2xl mx-auto">
            From highlight to organized knowledge — in under 2 seconds.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-blue-400 via-indigo-500 to-pink-500 -translate-y-1/2 opacity-20" />
          <div className="grid md:grid-cols-3 gap-10 lg:gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative text-center group"
              >
                <div className="relative z-10 inline-flex flex-col items-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 relative`}>
                    <step.icon className="w-9 h-9 text-white" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 bg-navy-900 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white shadow">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 mb-2">{step.title}</h3>
                  <p className="text-capsule-gray-dark leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-6">
                    <div className="w-[2px] h-10 bg-gradient-to-b from-electric-blue/40 to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
