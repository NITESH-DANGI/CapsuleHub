"use client";

import { motion } from "framer-motion";
import { Sparkles, Bookmark, Tags, Globe } from "lucide-react";

export default function DemoPreview() {
  return (
    <section className="py-24 lg:py-32 bg-navy-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-electric-blue/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-indigo-500/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-electric-blue/10 border border-electric-blue/20 text-electric-blue-light rounded-full text-sm font-semibold mb-4">
            See It In Action
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Your knowledge, <span className="gradient-text">capsulized</span>
          </h2>
          <p className="mt-4 text-lg text-capsule-gray max-w-2xl mx-auto">
            Watch how CapsuleHub seamlessly captures, summarizes, and organizes your web highlights.
          </p>
        </motion.div>

        {/* Browser Chrome Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-electric-blue/15 via-indigo-500/10 to-purple-600/15 rounded-3xl blur-2xl" />
            
            <div className="relative bg-navy-800/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              {/* Browser top bar */}
              <div className="flex items-center gap-3 px-5 py-3.5 bg-navy-900/80 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                </div>
                <div className="flex-1 mx-8">
                  <div className="flex items-center gap-2 bg-navy-900/60 rounded-lg px-4 py-1.5 border border-white/5 max-w-md mx-auto">
                    <Globe className="w-3.5 h-3.5 text-capsule-gray" />
                    <span className="text-xs text-capsule-gray font-mono">medium.com/article/ai-future</span>
                  </div>
                </div>
              </div>

              {/* Content area */}
              <div className="p-8 lg:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Left: "Webpage" content */}
                  <div className="space-y-4">
                    <div className="h-3 w-3/4 bg-white/10 rounded" />
                    <div className="h-3 w-full bg-white/10 rounded" />
                    
                    {/* Highlighted text */}
                    <div className="bg-electric-blue/20 border-l-2 border-electric-blue rounded-r-lg p-4 my-4">
                      <p className="text-white/90 text-sm leading-relaxed">
                        &quot;Artificial intelligence will transform how we interact with information, making knowledge more accessible and actionable than ever before.&quot;
                      </p>
                    </div>
                    
                    <div className="h-3 w-5/6 bg-white/10 rounded" />
                    <div className="h-3 w-2/3 bg-white/10 rounded" />
                    <div className="h-3 w-full bg-white/10 rounded" />
                    <div className="h-3 w-4/5 bg-white/10 rounded" />
                  </div>

                  {/* Right: CapsuleHub popup */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, x: 20 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-navy-900/80 border border-white/10 rounded-xl p-5 shadow-2xl"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-electric-blue to-indigo-500 flex items-center justify-center">
                        <Bookmark className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-white">CapsuleHub</span>
                      <span className="ml-auto text-xs text-green-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        Saved
                      </span>
                    </div>

                    <div className="bg-white/5 rounded-lg p-3 mb-3 border border-white/5">
                      <p className="text-white/80 text-xs leading-relaxed">
                        &quot;AI will transform how we interact with information, making knowledge more accessible...&quot;
                      </p>
                    </div>

                    <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 mb-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3 h-3 text-indigo-400" />
                        <span className="text-xs font-semibold text-indigo-300">AI Summary</span>
                      </div>
                      <p className="text-xs text-white/60 leading-relaxed">
                        Discusses AI&apos;s transformative impact on information accessibility and actionable knowledge.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {["#ai", "#future-tech", "#knowledge", "#research"].map((tag) => (
                        <span key={tag} className="px-2.5 py-1 bg-electric-blue/10 border border-electric-blue/20 rounded-full text-xs text-electric-blue-light font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
