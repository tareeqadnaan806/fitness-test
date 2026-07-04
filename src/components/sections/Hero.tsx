"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import { heroImage, benefits } from "@/utils/data";
import { fadeUp, MotionA, MotionDiv, MotionH1, MotionP, stagger } from "@/components/ui/Motion";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      <Image
        src={heroImage}
        alt="Athlete training in a premium dark gym"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0B0B0B_0%,rgba(11,11,11,0.88)_34%,rgba(11,11,11,0.45)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_22%,rgba(57,255,20,0.18),transparent_34%),linear-gradient(180deg,transparent_55%,#0B0B0B_100%)]" />

      <div className="section-shell relative z-10 grid min-h-[calc(100vh-80px)] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <MotionDiv
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <MotionDiv variants={fadeUp} className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-4 py-2 text-sm font-bold text-[#39FF14]">
            <span className="h-2 w-2 rounded-full bg-[#39FF14] shadow-[0_0_16px_#39FF14]" />
            Premium training studio
          </MotionDiv>
          <MotionH1
            variants={fadeUp}
            className="max-w-4xl text-5xl font-black leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl"
          >
            Transform Your Body. Transform Your Life.
          </MotionH1>
          <MotionP
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-xl"
          >
            Professional training programs designed to build strength, burn fat,
            and improve your lifestyle.
          </MotionP>
          <MotionDiv variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <MotionA
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              href="#programs"
              className="neon-glow inline-flex items-center justify-center gap-2 rounded-full bg-[#39FF14] px-7 py-4 text-sm font-black text-black"
            >
              Start Now <ArrowRight size={18} />
            </MotionA>
            <MotionA
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              href="#programs"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-7 py-4 text-sm font-black text-white backdrop-blur-xl"
            >
              <Play size={17} /> View Programs
            </MotionA>
          </MotionDiv>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="glass hidden rounded-3xl p-5 lg:block"
        >
          <div className="grid gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.label}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/35 p-4"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#39FF14] text-black">
                  <benefit.icon size={22} />
                </span>
                <span className="font-semibold text-white">{benefit.label}</span>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>

      <a
        href="#stats"
        aria-label="Scroll to stats"
        className="absolute bottom-7 left-1/2 z-20 inline-flex -translate-x-1/2 animate-bounce items-center justify-center rounded-full border border-white/15 bg-white/10 p-3 text-white backdrop-blur-xl"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
