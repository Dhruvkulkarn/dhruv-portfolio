"use client";

import { motion } from "framer-motion";

import type { ExperienceItem } from "@/data/experience";

interface TimelineItemProps {
  item: ExperienceItem;
  index: number;
}

export default function TimelineItem({
  item,
  index,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -30 : 30,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative grid gap-5 border-l border-white/[0.08] pl-7 sm:grid-cols-[130px_1fr] sm:gap-8 sm:pl-8"
    >
      <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border border-cyan/50 bg-[#090A0F] shadow-[0_0_18px_rgba(0,242,254,0.35)]" />

      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-cyan">
          {item.year}
        </p>

        <p className="mt-2 text-xs uppercase tracking-[0.14em] text-white/25">
          {item.type}
        </p>
      </div>

      <div className="pb-10">
        <h3 className="text-lg font-medium tracking-tight text-white sm:text-xl">
          {item.title}
        </h3>

        {item.organization && (
          <p className="mt-1 text-sm text-white/40">
            {item.organization}
          </p>
        )}

        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45 sm:text-[15px]">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}