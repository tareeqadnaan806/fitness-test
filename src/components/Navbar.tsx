"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/utils/data";

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-white/10 bg-[#0B0B0B]/92 shadow-2xl shadow-black/40 backdrop-blur-xl"
          : "bg-[#0B0B0B]/30 backdrop-blur-md"
      }`}
    >
      <nav
        className="section-shell flex h-20 items-center justify-between"
        aria-label="Primary navigation"
      >
        <a href="#home" className="text-xl font-black tracking-normal text-white">
          FITNESS<span className="text-[#39FF14]">+</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks
            .filter((link) => link.href !== "#pricing")
            .map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-zinc-300 transition hover:text-[#39FF14]"
              >
                {link.label}
              </a>
            ))}
        </div>

        <div className="hidden rounded-full bg-[#39FF14] px-5 py-3 text-sm font-bold text-black lg:inline-flex opacity-0" />

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="section-shell pb-5 lg:hidden">
          <div className="glass grid gap-1 rounded-2xl p-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-white/10 hover:text-[#39FF14]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 rounded-full bg-[#39FF14] px-4 py-3 text-center text-sm font-bold text-black opacity-0" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
