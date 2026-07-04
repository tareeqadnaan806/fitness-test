"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/utils/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionDiv, MotionSection, viewport } from "@/components/ui/Motion";

export function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setActive((current) => (current + 1) % testimonials.length),
      4200,
    );
    return () => window.clearInterval(id);
  }, []);

  const testimonial = testimonials[active];

  return (
    <MotionSection
      id="testimonials"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      className="section-shell py-20"
    >
      <SectionHeading
        eyebrow="Testimonials"
        title="Members who train with intent."
        copy="Real feedback from people who wanted stronger habits and better results."
      />
      <div className="glass mx-auto max-w-4xl rounded-3xl p-6 sm:p-10">
        <MotionDiv
          key={testimonial.name}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="grid items-center gap-8 md:grid-cols-[auto_1fr]"
        >
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={112}
            height={112}
            className="h-28 w-28 rounded-full object-cover ring-4 ring-[#39FF14]/40"
          />
          <div>
            <div className="mb-4 flex gap-1 text-[#39FF14]">
              {Array.from({ length: testimonial.rating }).map((_, index) => (
                <Star key={index} size={20} fill="currentColor" />
              ))}
            </div>
            <p className="text-xl font-semibold leading-9 text-white">"{testimonial.review}"</p>
            <p className="mt-5 font-black text-[#39FF14]">{testimonial.name}</p>
          </div>
        </MotionDiv>
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show testimonial from ${item.name}`}
              onClick={() => setActive(index)}
              className={`h-2.5 rounded-full transition ${
                active === index ? "w-9 bg-[#39FF14]" : "w-2.5 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
