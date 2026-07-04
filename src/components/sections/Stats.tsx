"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { stats } from "@/utils/data";
import { useCountUp } from "@/hooks/useCountUp";
import { fadeUp, MotionDiv, MotionSection, stagger, viewport } from "@/components/ui/Motion";

function StatCard({ value, suffix, label }: (typeof stats)[number]) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.6 });
  const count = useCountUp(value, visible);

  return (
    <MotionDiv
      ref={ref}
      variants={fadeUp}
      className="glass rounded-3xl p-6 text-center transition hover:-translate-y-1 hover:border-[#39FF14]/40"
    >
      <p className="text-4xl font-black text-white sm:text-5xl">
        {count}
        <span className="text-[#39FF14]">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-400">
        {label}
      </p>
    </MotionDiv>
  );
}

export function Stats() {
  return (
    <MotionSection
      id="stats"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell py-16"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </MotionSection>
  );
}
