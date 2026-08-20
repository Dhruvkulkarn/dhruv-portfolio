"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers3,
} from "lucide-react";

import SectionHeading from "@/components/section-heading";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "Building complete applications across frontend interfaces, backend APIs, authentication and databases.",
  },
  {
    icon: BrainCircuit,
    title: "Applied AI",
    description:
      "Integrating LLMs into practical products including model evaluation, document analysis and interview feedback.",
  },
  {
    icon: Layers3,
    title: "Interactive Systems",
    description:
      "Exploring 3D interfaces, simulations and richer browser experiences beyond traditional web applications.",
  },
  {
    icon: GraduationCap,
    title: "Currently Growing",
    description:
      "Pursuing MCA while continuously building production-oriented software and expanding my engineering skills.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/3 h-[380px] w-[380px] rounded-full bg-cyan/[0.035] blur-[120px]"
      />

      <div className="section-container relative z-10">
        <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="About me"
              title="Building beyond the tutorial."
              description="I enjoy turning ideas into real, working software — especially when the project combines full-stack engineering, applied AI and interactive experiences."
            />

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 space-y-5 text-[15px] leading-8 text-white/50 sm:text-base"
            >
              <p>
                I&apos;m Dhruv N K, a Full-Stack Developer and Applied AI
                Engineer currently pursuing my Master of Computer Applications.
                My focus is on learning through building products that solve
                practical problems.
              </p>

              <p>
                My projects range from comparing large language models and
                analysing legal documents with AI to building interactive
                football tactics systems using browser-based 3D technologies.
              </p>

              <p>
                I&apos;m especially interested in modern web engineering,
                generative AI systems, product architecture and creating
                experiences that feel both technically strong and enjoyable to
                use.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/50">
                Coimbatore, India
              </span>

              <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/50">
                MCA Candidate
              </span>

              <span className="rounded-full border border-cyan/20 bg-cyan/[0.05] px-4 py-2 text-xs text-cyan">
                Open to opportunities
              </span>
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 32,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -5,
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan/20 hover:bg-white/[0.04]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan/[0.035] blur-3xl transition-opacity duration-300 group-hover:bg-cyan/[0.08]"
                  />

                  <div className="relative">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/15 bg-cyan/[0.06] text-cyan">
                      <Icon size={20} />
                    </div>

                    <h3 className="text-base font-medium text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/40">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}