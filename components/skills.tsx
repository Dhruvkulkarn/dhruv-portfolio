"use client";

import { motion } from "framer-motion";

import SectionHeading from "@/components/section-heading";
import SkillCard from "@/components/skill-card";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute right-[-180px] top-[20%] h-[450px] w-[450px] rounded-full bg-azure/[0.045] blur-[140px]"
      />

      <div className="section-container relative z-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technology"
            title="Tools I build with."
            description="A practical stack developed through building full-stack applications, AI integrations, databases and interactive browser experiences."
          />

          <motion.p
            initial={{
              opacity: 0,
              x: 20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.15,
            }}
            className="max-w-sm text-sm leading-7 text-white/35"
          >
            No artificial proficiency percentages — these are technologies I
            have used across learning, development and project implementation.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{
            opacity: 0,
            scaleX: 0,
          }}
          whileInView={{
            opacity: 1,
            scaleX: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-16 h-px origin-left bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />
      </div>
    </section>
  );
}