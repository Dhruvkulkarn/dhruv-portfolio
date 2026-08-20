"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Box,
  Code2,
  Database,
  Server,
  Wrench,
} from "lucide-react";

import type { SkillCategory } from "@/data/skills";

interface SkillCardProps {
  category: SkillCategory;
  index: number;
}

const iconMap = {
  frontend: Code2,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  graphics: Box,
  tools: Wrench,
};

export default function SkillCard({
  category,
  index,
}: SkillCardProps) {
  const Icon =
    iconMap[category.id as keyof typeof iconMap] ?? Code2;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.18,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -6,
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#11131C]/70 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan/20"
    >
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-azure/[0.04] blur-[55px] transition-all duration-500 group-hover:bg-cyan/[0.09]"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035] text-white/65 transition-colors duration-300 group-hover:border-cyan/20 group-hover:bg-cyan/[0.07] group-hover:text-cyan">
            <Icon size={20} />
          </div>

          <span className="text-xs tabular-nums text-white/20">
            0{index + 1}
          </span>
        </div>

        <h3 className="mt-6 text-lg font-medium tracking-tight text-white">
          {category.title}
        </h3>

        <p className="mt-3 min-h-[56px] text-sm leading-7 text-white/40">
          {category.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-xs text-white/50 transition-all duration-300 group-hover:border-white/10"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}