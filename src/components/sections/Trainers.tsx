"use client";

import Image from "next/image";
import { trainers } from "@/utils/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, MotionDiv, MotionSection, stagger, viewport } from "@/components/ui/Motion";

export function Trainers() {
  return (
    <MotionSection
      id="trainers"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell py-20"
    >
      <SectionHeading
        eyebrow="Trainers"
        title="Elite coaching without the ego."
        copy="Experienced specialists who keep sessions technical, personal, and motivating."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {trainers.map((trainer) => (
          <MotionDiv
            key={trainer.name}
            variants={fadeUp}
            whileHover={{ y: -8 }}
            className="glass group overflow-hidden rounded-3xl"
          >
            <div className="relative h-96 overflow-hidden">
              <Image
                src={trainer.image}
                alt={`${trainer.name}, ${trainer.specialty}`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-black text-white">{trainer.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#39FF14]">{trainer.specialty}</p>
                <p className="mt-1 text-sm text-zinc-300">{trainer.experience} experience</p>
              </div>
            </div>
            <div className="flex gap-3 p-5">
              {trainer.socials.map((Icon, index) => (
                <a
                  key={`${trainer.name}-${index}`}
                  href="#pricing"
                  aria-label={`${trainer.name} social profile`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-[#39FF14]/50 hover:text-[#39FF14]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </MotionDiv>
        ))}
      </div>
    </MotionSection>
  );
}
