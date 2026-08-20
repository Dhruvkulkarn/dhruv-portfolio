"use client";

import { motion } from "framer-motion";
import { GraduationCap, Rocket } from "lucide-react";

import SectionHeading from "@/components/section-heading";
import TimelineItem from "@/components/timeline-item";
import { experience } from "@/data/experience";

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/4 h-[420px] w-[420px] rounded-full bg-azure/[0.04] blur-[130px]"
      />

      <div className="section-container relative z-10">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Journey"
              title="Learning by building."
              description="My path so far combines academic learning with hands-on product development across full-stack systems, applied AI and interactive web experiences."
            />

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.15,
              }}
              className="mt-8 space-y-3"
            >
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
                <GraduationCap
                  size={17}
                  className="text-cyan"
                />

                <span className="text-sm text-white/55">
                  MCA Candidate — KGISL Institute of Technology
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
                <Rocket
                  size={17}
                  className="text-cyan"
                />

                <span className="text-sm text-white/55">
                  Building and deploying production-oriented projects
                </span>
              </div>
            </motion.div>
          </div>

          <div>
            {experience.map((item, index) => (
              <TimelineItem
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}