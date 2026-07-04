import { Globe2, Link, MessageCircle, Send } from "lucide-react";
import { navLinks } from "@/utils/data";

const socialIcons = [Globe2, MessageCircle, Send, Link];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-12">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <a href="#home" className="text-2xl font-black text-white">
            FITNESS<span className="text-[#39FF14]">+</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">
            Premium coaching, modern equipment, and training programs built for measurable progress.
          </p>
          <div className="mt-6 flex gap-3">
            {socialIcons.map((Icon, index) => (
              <a
                key={index}
                href="#pricing"
                aria-label="Social profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-[#39FF14]/50 hover:text-[#39FF14]"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white">Quick Links</h2>
          <div className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-zinc-400 transition hover:text-[#39FF14]">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white">Newsletter</h2>
          <form className="mt-5 flex overflow-hidden rounded-full border border-white/10 bg-white/5">
            <input
              type="email"
              aria-label="Email address"
              placeholder="Email address"
              className="min-w-0 flex-1 bg-transparent px-5 py-4 text-sm text-white placeholder:text-zinc-600"
            />
            <button type="submit" aria-label="Subscribe" className="bg-[#39FF14] px-5 text-black">
              <Send size={18} />
            </button>
          </form>
          <p className="mt-6 text-xs text-zinc-500">
            Copyright 2026 FITNESS+. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
