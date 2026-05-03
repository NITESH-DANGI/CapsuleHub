"use client";

import { motion } from "framer-motion";
import { Bookmark, Sparkles, Tags } from "lucide-react";

const features = [
  {
    icon: Bookmark,
    title: "Save Anywhere",
    description:
      "Highlight any text on the web and save it to your CapsuleHub with a single click. Works on any website, any page.",
    gradient: "from-blue-500 to-cyan-400",
    glowColor: "rgba(59, 130, 246, 0.15)",
  },
  {
    icon: Sparkles,
    title: "AI Summary",
    description:
      "Instantly get an AI-generated summary of every snippet you save. Understand context without re-reading the source.",
    gradient: "from-indigo-500 to-purple-500",
    glowColor: "rgba(99, 102, 241, 0.15)",
  },
  {
    icon: Tags,
    title: "Smart Tags",
    description:
      "Our AI automatically categorizes and tags your saved content, making it effortless to search and organize later.",
    gradient: "from-violet-500 to-pink-500",
    glowColor: "rgba(139, 92, 246, 0.15)",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-capsule-white relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #0F2D6B 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-electric-blue/10 text-electric-blue rounded-full text-sm font-semibold mb-4">
            Core Features
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Everything you need to{" "}
            <span className="gradient-text">capture knowledge</span>
          </h2>
          <p className="mt-4 text-lg text-capsule-gray-dark max-w-2xl mx-auto">
            Three powerful features working together to make sure you never lose a valuable piece of information again.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-electric-blue/20"
              style={{ "--glow": feature.glowColor } as React.CSSProperties}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                style={{ boxShadow: `0 0 60px ${feature.glowColor}` }} 
              />

              <div className="relative">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-navy-900 mb-3">{feature.title}</h3>
                <p className="text-capsule-gray-dark leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
