"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/utils/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, MotionDiv, MotionSection, stagger, viewport } from "@/components/ui/Motion";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <MotionSection
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell py-20"
    >
      <SectionHeading
        eyebrow="FAQ"
        title="Answers before your first session."
      />
      <div className="mx-auto grid max-w-4xl gap-3">
        {faqs.map((faq, index) => (
          <MotionDiv key={faq.question} variants={fadeUp} className="glass rounded-2xl">
            <button
              type="button"
              aria-expanded={open === index}
              onClick={() => setOpen(open === index ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-white"
            >
              {faq.question}
              <ChevronDown
                size={20}
                className={`shrink-0 transition ${open === index ? "rotate-180 text-[#39FF14]" : ""}`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ${
                open === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-7 text-zinc-400">{faq.answer}</p>
              </div>
            </div>
          </MotionDiv>
        ))}
      </div>
    </MotionSection>
  );
}
