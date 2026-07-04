"use client";

import { ArrowRight } from "lucide-react";
import { programs } from "@/utils/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, MotionDiv, MotionSection, stagger, viewport } from "@/components/ui/Motion";

export function Programs() {
  return (
    <MotionSection
      id="programs"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell py-20"
    >
      <SectionHeading
        eyebrow="Programs"
        title="Built for every goal, coached with precision."
        copy="Choose focused tracks that scale with your fitness, recovery, and lifestyle."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <MotionDiv
            key={program.name}
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.01 }}
            className="glass group rounded-3xl p-6"
          >
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#39FF14] text-black shadow-[0_0_28px_rgba(57,255,20,0.28)]">
              <program.icon size={25} />
            </div>
            <h3 className="text-xl font-black text-white">{program.name}</h3>
            <p className="mt-3 min-h-20 text-sm leading-7 text-zinc-400">{program.description}</p>
            <a
              href="#trainers"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#39FF14]"
            >
              Learn More
              <ArrowRight className="transition group-hover:translate-x-1" size={17} />
            </a>
          </MotionDiv>
        ))}
      </div>
    </MotionSection>
  );
}
