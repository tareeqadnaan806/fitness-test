"use client";

import Image from "next/image";
import { gallery } from "@/utils/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, MotionDiv, MotionSection, stagger, viewport } from "@/components/ui/Motion";

export function Gallery() {
  return (
    <MotionSection
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="section-shell py-20"
    >
      <SectionHeading
        eyebrow="Gallery"
        title="A studio built for intensity."
        copy="Premium equipment, sharp coaching spaces, and room to move."
      />
      <div className="masonry">
        {gallery.map((item) => (
          <MotionDiv
            key={item.src}
            variants={fadeUp}
            className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-3xl ${item.height}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
          </MotionDiv>
        ))}
      </div>
    </MotionSection>
  );
}
