"use client";

import { Calculator } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, MotionDiv, MotionSection, viewport } from "@/components/ui/Motion";

function getCategory(bmi: number) {
  if (!bmi) return "Enter your height and weight";
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export function BmiCalculator() {
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(78);

  const bmi = useMemo(() => {
    if (!height || !weight) return 0;
    const meters = height / 100;
    return Number((weight / (meters * meters)).toFixed(1));
  }, [height, weight]);

  const category = getCategory(bmi);

  return (
    <MotionSection
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell py-20"
    >
      <SectionHeading
        eyebrow="BMI Calculator"
        title="Check your starting point."
        copy="Instant BMI feedback to help frame your first coaching conversation."
      />
      <MotionDiv variants={fadeUp} className="glass mx-auto grid max-w-4xl gap-6 rounded-3xl p-6 md:grid-cols-2">
        <div className="grid gap-5">
          <label className="grid gap-2 text-sm font-semibold text-zinc-300">
            Height
            <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-black/30">
              <input
                type="number"
                min="80"
                max="240"
                value={height}
                onChange={(event) => setHeight(Number(event.target.value))}
                className="w-full bg-transparent px-4 py-4 text-lg font-bold text-white"
              />
              <span className="flex items-center px-4 text-sm font-bold text-zinc-400">cm</span>
            </div>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-zinc-300">
            Weight
            <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-black/30">
              <input
                type="number"
                min="25"
                max="250"
                value={weight}
                onChange={(event) => setWeight(Number(event.target.value))}
                className="w-full bg-transparent px-4 py-4 text-lg font-bold text-white"
              />
              <span className="flex items-center px-4 text-sm font-bold text-zinc-400">kg</span>
            </div>
          </label>
        </div>
        <div className="rounded-3xl border border-[#39FF14]/25 bg-[#39FF14]/10 p-6">
          <Calculator className="text-[#39FF14]" size={34} />
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">
            Your BMI
          </p>
          <p className="mt-2 text-6xl font-black text-white">{bmi || "--"}</p>
          <p className="mt-4 inline-flex rounded-full bg-[#39FF14] px-4 py-2 text-sm font-black text-black">
            {category}
          </p>
        </div>
      </MotionDiv>
    </MotionSection>
  );
}
