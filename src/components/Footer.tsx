"use client";

import Link from "next/link";
import { Pill, ExternalLink, Globe, Heart } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "/changelog" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "API Reference", href: "/docs#api" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  Connect: [
    { label: "GitHub", href: "https://github.com/NITESH-DANGI/capsulehub" },
    { label: "Twitter", href: "#" },
    { label: "Discord", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-electric-blue/5 rounded-full blur-[120px]" />

      {/* CTA Banner */}
      <div className="relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Ready to capture your ideas?
          </h2>
          <p className="text-capsule-gray mb-8 max-w-lg mx-auto">
            Join thousands of users who never lose a piece of valuable information again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-electric-blue hover:bg-electric-blue-light text-white font-semibold rounded-full transition-all duration-300 glow-blue hover:glow-blue-intense text-base"
            >
              <Globe className="w-5 h-5" />
              Install Now — It&apos;s Free
            </a>
            <a
              href="https://github.com/NITESH-DANGI/capsulehub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-medium rounded-full border border-white/10 hover:border-white/20 transition-all duration-300 text-base"
            >
              <ExternalLink className="w-5 h-5" />
              Star on GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-electric-blue to-indigo-500 flex items-center justify-center">
                <Pill className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Capsule<span className="text-electric-blue-light">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-capsule-gray leading-relaxed max-w-xs">
              The AI-powered browser extension that saves, tags, and summarizes your web content.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-capsule-gray hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-capsule-gray">
            © {new Date().getFullYear()} CapsuleHub. All rights reserved.
          </p>
          <p className="text-sm text-capsule-gray flex items-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> by{" "}
            <a href="#" className="text-electric-blue-light hover:text-white transition-colors">
              Blooming Hives
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
