"use client";

import { motion } from "framer-motion";
import { GitCommit, Rocket, Bug, Sparkles, Tag } from "lucide-react";

const releases = [
  {
    version: "1.2.0",
    date: "April 28, 2026",
    tag: "Latest",
    tagColor: "bg-green-500/10 text-green-400 border-green-500/20",
    icon: Rocket,
    changes: [
      { type: "feature", text: "Team sync — share capsules with your team in real-time" },
      { type: "feature", text: "Side panel support — browse capsules without leaving your tab" },
      { type: "improvement", text: "AI summary quality improved with GPT-4o integration" },
      { type: "fix", text: "Fixed duplicate tag generation on rapid saves" },
    ],
  },
  {
    version: "1.1.0",
    date: "March 15, 2026",
    tag: null,
    tagColor: "",
    icon: Sparkles,
    changes: [
      { type: "feature", text: "AI-powered smart tags — auto-categorize saved content" },
      { type: "feature", text: "Keyboard shortcut: Ctrl+Shift+S to save selection" },
      { type: "improvement", text: "Extension popup redesign with dark mode" },
      { type: "fix", text: "Fixed authentication timeout on slow connections" },
    ],
  },
  {
    version: "1.0.1",
    date: "February 20, 2026",
    tag: null,
    tagColor: "",
    icon: Bug,
    changes: [
      { type: "fix", text: "Fixed extension not loading on certain Chromium browsers" },
      { type: "fix", text: "Resolved sync conflict when saving from multiple tabs" },
      { type: "improvement", text: "Improved save speed by 40%" },
    ],
  },
  {
    version: "1.0.0",
    date: "February 1, 2026",
    tag: "Initial Release",
    tagColor: "bg-electric-blue/10 text-electric-blue-light border-electric-blue/20",
    icon: Rocket,
    changes: [
      { type: "feature", text: "Save any text from the web with one click" },
      { type: "feature", text: "AI-generated summaries for every capsule" },
      { type: "feature", text: "Chrome extension with popup interface" },
      { type: "feature", text: "Cloud sync across devices" },
      { type: "feature", text: "Search and filter saved capsules" },
    ],
  },
];

const typeStyles: Record<string, { label: string; color: string }> = {
  feature: { label: "New", color: "bg-green-500/10 text-green-500 border-green-500/20" },
  improvement: { label: "Improved", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  fix: { label: "Fixed", color: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
};

export default function ChangelogPage() {
  return (
    <section className="min-h-screen bg-capsule-white pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-blue to-indigo-500 flex items-center justify-center">
              <GitCommit className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-navy-900" style={{ fontFamily: "var(--font-display)" }}>
              Changelog
            </h1>
          </div>
          <p className="text-lg text-capsule-gray-dark">
            Track every update, fix, and new feature shipped in CapsuleHub.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-electric-blue/40 via-indigo-500/20 to-transparent" />

          <div className="space-y-12">
            {releases.map((release, idx) => (
              <motion.div
                key={release.version}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-14"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1 w-10 h-10 rounded-xl bg-white border-2 border-electric-blue/20 flex items-center justify-center shadow-sm">
                  <release.icon className="w-5 h-5 text-electric-blue" />
                </div>

                {/* Release card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <h2 className="text-xl font-bold text-navy-900 flex items-center gap-2">
                      <Tag className="w-4 h-4 text-electric-blue" />
                      v{release.version}
                    </h2>
                    {release.tag && (
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${release.tagColor}`}>
                        {release.tag}
                      </span>
                    )}
                    <span className="text-sm text-capsule-gray-dark ml-auto">{release.date}</span>
                  </div>

                  <ul className="space-y-2.5">
                    {release.changes.map((change, cIdx) => {
                      const style = typeStyles[change.type];
                      return (
                        <li key={cIdx} className="flex items-start gap-3">
                          <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold border mt-0.5 shrink-0 ${style.color}`}>
                            {style.label}
                          </span>
                          <span className="text-sm text-capsule-gray-dark leading-relaxed">{change.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
