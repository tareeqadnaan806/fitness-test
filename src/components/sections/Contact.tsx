"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeLeft, fadeRight, MotionDiv, MotionSection, viewport } from "@/components/ui/Motion";

export function Contact() {
  return (
    <MotionSection
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell grid gap-8 py-20 lg:grid-cols-[1.05fr_0.95fr]"
    >
      <MotionDiv variants={fadeLeft}>
        <SectionHeading
          align="left"
          eyebrow="Contact"
          title="Book your first assessment."
          copy="Tell us your goal and a coach will help you choose the right starting point."
        />
        <form className="glass grid gap-4 rounded-3xl p-6">
          {["Name", "Email", "Phone"].map((label) => (
            <label key={label} className="grid gap-2 text-sm font-semibold text-zinc-300">
              {label}
              <input
                type={label === "Email" ? "email" : label === "Phone" ? "tel" : "text"}
                placeholder={label}
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-white placeholder:text-zinc-600"
              />
            </label>
          ))}
          <label className="grid gap-2 text-sm font-semibold text-zinc-300">
            Message
            <textarea
              placeholder="Your goal"
              rows={5}
              className="resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-white placeholder:text-zinc-600"
            />
          </label>
          <button
            type="submit"
            className="neon-glow rounded-full bg-[#39FF14] px-6 py-4 text-sm font-black text-black transition hover:scale-[1.01]"
          >
            Send Message
          </button>
        </form>
      </MotionDiv>

      <MotionDiv variants={fadeRight} className="grid gap-5">
        <div className="glass grid min-h-[360px] place-items-center rounded-3xl p-6">
          <div className="text-center">
            <MapPin className="mx-auto text-[#39FF14]" size={40} />
            <p className="mt-4 text-xl font-black text-white">Google Maps</p>
            <p className="mt-2 text-sm text-zinc-400">Premium training studio location</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <a href="tel:+15550147828" className="glass flex items-center gap-3 rounded-2xl p-4 text-zinc-200">
            <Phone className="text-[#39FF14]" size={20} />
            +1 555 014 7828
          </a>
          <a href="mailto:hello@fitnessplus.com" className="glass flex items-center gap-3 rounded-2xl p-4 text-zinc-200">
            <Mail className="text-[#39FF14]" size={20} />
            hello@fitnessplus.com
          </a>
        </div>
      </MotionDiv>
    </MotionSection>
  );
}
