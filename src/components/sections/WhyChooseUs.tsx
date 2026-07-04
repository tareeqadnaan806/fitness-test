"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { checklist, chooseImage } from "@/utils/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeLeft, fadeRight, MotionDiv, MotionSection, viewport } from "@/components/ui/Motion";

export function WhyChooseUs() {
  return (
    <MotionSection
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell grid items-center gap-10 py-20 lg:grid-cols-2"
    >
      <MotionDiv variants={fadeLeft} className="group relative min-h-[420px] overflow-hidden rounded-3xl">
        <Image
          src={chooseImage}
          alt="Athlete training with battle ropes"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </MotionDiv>

      <MotionDiv variants={fadeRight}>
        <SectionHeading
          align="left"
          eyebrow="Why Choose Us"
          title="A premium training environment with measurable outcomes."
          copy="Every detail is designed to make hard work feel focused, structured, and worth repeating."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {checklist.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#39FF14] text-black">
                <Check size={18} />
              </span>
              <span className="font-semibold text-zinc-100">{item}</span>
            </div>
          ))}
        </div>
      </MotionDiv>
    </MotionSection>
  );
}
