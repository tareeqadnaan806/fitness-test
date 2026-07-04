"use client";

import { Check } from "lucide-react";
import { prices } from "@/utils/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, MotionDiv, MotionSection, stagger, viewport } from "@/components/ui/Motion";

export function Pricing() {
  return (
    <MotionSection
      id="pricing"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell py-20"
    >
      <SectionHeading
        eyebrow="Pricing"
        title="Choose your level of commitment."
        copy="Flexible plans built for consistent training, coaching, and progress."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {prices.map((plan) => (
          <MotionDiv
            key={plan.name}
            variants={fadeUp}
            whileHover={{ y: -8 }}
            className={`relative rounded-3xl p-6 ${
              plan.featured
                ? "border border-[#39FF14]/50 bg-[#39FF14]/10 shadow-[0_0_45px_rgba(57,255,20,0.18)]"
                : "glass"
            }`}
          >
            {plan.featured ? (
              <span className="absolute right-6 top-6 rounded-full bg-[#39FF14] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-black">
                Popular
              </span>
            ) : null}
            <h3 className="text-2xl font-black text-white">{plan.name}</h3>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-5xl font-black text-white">{plan.price}</span>
              <span className="pb-2 text-zinc-400">/month</span>
            </div>
            <div className="my-8 h-px bg-white/10" />
            <ul className="grid gap-4">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm font-semibold text-zinc-200">
                  <Check size={18} className="text-[#39FF14]" />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#programs"
              className={`mt-8 inline-flex w-full justify-center rounded-full px-5 py-4 text-sm font-black transition hover:scale-[1.02] ${
                plan.featured
                  ? "neon-glow bg-[#39FF14] text-black"
                  : "border border-white/15 bg-white/5 text-white hover:border-[#39FF14]/50"
              }`}
            >
              Get Started
            </a>
          </MotionDiv>
        ))}
      </div>
    </MotionSection>
  );
}
