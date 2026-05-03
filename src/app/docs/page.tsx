"use client";

import { motion } from "framer-motion";
import { Book, Key, Shield, Terminal, FileCode, Settings } from "lucide-react";

const sections = [
  {
    id: "setup",
    icon: Settings,
    title: "Setup Guide",
    content: [
      {
        subtitle: "Installation",
        text: `1. Visit the Chrome Web Store and search for "CapsuleHub"\n2. Click "Add to Chrome" to install the extension\n3. Pin the extension to your toolbar for easy access\n4. Click the CapsuleHub icon to sign in with your account`,
      },
      {
        subtitle: "First Capsule",
        text: `1. Navigate to any webpage\n2. Highlight the text you want to save\n3. Click the CapsuleHub icon or use Ctrl+Shift+S\n4. Your capsule is automatically saved, summarized, and tagged!`,
      },
    ],
  },
  {
    id: "api",
    title: "API Reference",
    icon: Terminal,
    content: [
      {
        subtitle: "Authentication",
        text: `All API requests require a Bearer token in the Authorization header:\n\nAuthorization: Bearer YOUR_API_KEY\n\nYou can generate API keys from your CapsuleHub dashboard under Settings > API Keys.`,
      },
      {
        subtitle: "Endpoints",
        text: `GET /api/capsules — List all capsules\nGET /api/capsules/:id — Get a single capsule\nPOST /api/capsules — Create a new capsule\nDELETE /api/capsules/:id — Delete a capsule\nGET /api/tags — List all tags\nPOST /api/capsules/:id/summarize — Re-generate AI summary`,
      },
    ],
  },
  {
    id: "permissions",
    title: "Manifest Permissions",
    icon: Shield,
    content: [
      {
        subtitle: "Required Permissions",
        text: `• activeTab — Access the current tab to read selected text\n• storage — Save user preferences and cached capsules locally\n• identity — Authenticate with your CapsuleHub account\n• contextMenus — Add "Save to CapsuleHub" to right-click menu`,
      },
      {
        subtitle: "Optional Permissions",
        text: `• tabs — Access tab URLs to save source information\n• notifications — Show alerts when a capsule is saved\n• sidePanel — Open CapsuleHub in the Chrome side panel`,
      },
    ],
  },
];

export default function DocsPage() {
  return (
    <section className="min-h-screen bg-capsule-white pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-blue to-indigo-500 flex items-center justify-center">
              <Book className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-navy-900" style={{ fontFamily: "var(--font-display)" }}>
              Documentation
            </h1>
          </div>
          <p className="text-lg text-capsule-gray-dark">
            Everything you need to get started with CapsuleHub — from installation to API usage.
          </p>
        </motion.div>

        {/* Table of contents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white border border-gray-200 rounded-2xl p-6 mb-12 shadow-sm"
        >
          <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4 flex items-center gap-2">
            <FileCode className="w-4 h-4" />
            On This Page
          </h3>
          <ul className="space-y-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex items-center gap-2 text-sm text-capsule-gray-dark hover:text-electric-blue transition-colors py-1"
                >
                  <section.icon className="w-4 h-4" />
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Sections */}
        <div className="space-y-16">
          {sections.map((section, idx) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-electric-blue/10 flex items-center justify-center">
                  <section.icon className="w-4 h-4 text-electric-blue" />
                </div>
                <h2 className="text-2xl font-bold text-navy-900">{section.title}</h2>
              </div>

              <div className="space-y-8">
                {section.content.map((block) => (
                  <div key={block.subtitle} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-navy-900 mb-3 flex items-center gap-2">
                      <Key className="w-4 h-4 text-electric-blue" />
                      {block.subtitle}
                    </h3>
                    <pre className="text-sm text-capsule-gray-dark leading-relaxed whitespace-pre-wrap font-mono bg-gray-50 rounded-lg p-4 border border-gray-100">
                      {block.text}
                    </pre>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
