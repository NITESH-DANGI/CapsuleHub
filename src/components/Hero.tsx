"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Globe, ExternalLink, Sparkles } from "lucide-react";

const tags = ["#productivity", "#ai-summary", "#web-clip", "#research", "#design"];

const snippetText = `"The best way to predict the future is to invent it." — Alan Kay`;

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const [showTags, setShowTags] = useState<number[]>([]);
  const [typingDone, setTypingDone] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let i = 0;
    intervalRef.current = setInterval(() => {
      if (i < snippetText.length) {
        setDisplayedText(snippetText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(intervalRef.current!);
        setTypingDone(true);
      }
    }, 35);
    return () => clearInterval(intervalRef.current!);
  }, []);

  useEffect(() => {
    if (!typingDone) return;
    tags.forEach((_, idx) => {
      setTimeout(() => {
        setShowTags((prev) => [...prev, idx]);
      }, 400 * (idx + 1));
    });
  }, [typingDone]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900">
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-electric-blue/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-electric-blue/10 border border-electric-blue/20 rounded-full text-electric-blue-light text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              AI-Powered Browser Extension
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              Save Anything.{" "}
              <span className="gradient-text">Find Everything.</span>
            </h1>

            <p className="mt-6 text-lg text-capsule-gray leading-relaxed max-w-lg">
              CapsuleHub lets you save any text from the web, auto-tags it with AI, and creates rich summaries — so you never lose an idea again.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-electric-blue hover:bg-electric-blue-light text-white font-semibold rounded-full transition-all duration-300 glow-blue hover:glow-blue-intense text-base"
              >
                <Globe className="w-5 h-5" />
                Install on Chrome
                <span className="text-white/50 text-sm">— It&apos;s free</span>
              </a>
              <a
                href="https://github.com/NITESH-DANGI/capsulehub"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-medium rounded-full border border-white/10 hover:border-white/20 transition-all duration-300 text-base"
              >
                <ExternalLink className="w-5 h-5" />
                View on GitHub
              </a>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm text-capsule-gray">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                50+ active users
              </div>
              <div className="flex items-center gap-2">
                <span>⭐</span>
                4.9 on Chrome Store
              </div>
            </div>
          </motion.div>

          {/* Right — Animated Capsule Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Glow behind card */}
              <div className="absolute -inset-4 bg-gradient-to-br from-electric-blue/20 via-indigo-500/20 to-purple-600/20 rounded-3xl blur-2xl animate-pulse-glow" />
              
              {/* Card */}
              <div className="relative bg-navy-800/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
                {/* Card header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-capsule-gray font-mono">capsulehub.ext</span>
                </div>

                {/* Saved snippet label */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg bg-electric-blue/20 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-electric-blue-light" />
                  </div>
                  <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">New Capsule Saved</span>
                </div>

                {/* Typing text area */}
                <div className="bg-navy-900/60 rounded-xl p-4 mb-4 min-h-[80px] border border-white/5">
                  <p className="text-white/90 text-sm leading-relaxed font-mono">
                    {displayedText}
                    {!typingDone && (
                      <span className="inline-block w-[2px] h-4 bg-electric-blue-light ml-0.5 animate-blink align-middle" />
                    )}
                  </p>
                </div>

                {/* AI summary */}
                {typingDone && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3 mb-4"
                  >
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="w-3 h-3 text-indigo-400" />
                      <span className="text-xs font-semibold text-indigo-300">AI Summary</span>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">
                      A motivational quote by computing pioneer Alan Kay about proactive innovation and shaping the future through invention.
                    </p>
                  </motion.div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, idx) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={showTags.includes(idx) ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        showTags.includes(idx)
                          ? "bg-electric-blue/10 border-electric-blue/30 text-electric-blue-light"
                          : "bg-transparent border-transparent text-transparent"
                      }`}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-capsule-white to-transparent" />
    </section>
  );
}
