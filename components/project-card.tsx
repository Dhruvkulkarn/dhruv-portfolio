"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";

import ProjectTech from "@/components/project-tech";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({
  project,
  index,
  onOpen,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 45,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.16,
      }}
      transition={{
        duration: 0.75,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -6,
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#11131C]/70 backdrop-blur-xl transition-all duration-500 hover:border-cyan/20"
    >
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan/[0.035] blur-[80px] transition-all duration-500 group-hover:bg-cyan/[0.09]"
      />

      <div className="relative flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium tracking-[0.2em] text-cyan">
              {project.number}
            </span>

            {project.featured && (
              <span className="flex items-center gap-1.5 rounded-full border border-cyan/15 bg-cyan/[0.05] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-cyan">
                <Sparkles size={11} />
                Featured
              </span>
            )}
          </div>

          <span
            className={`rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] ${
              project.status === "Live"
                ? "border-cyan/20 bg-cyan/[0.05] text-cyan"
                : "border-white/10 bg-white/[0.03] text-white/35"
            }`}
          >
            {project.status}
          </span>
        </div>

        <div className="mt-7">
          <h3 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
            {project.name}
          </h3>

          <p className="mt-2 text-sm font-medium text-white/45">
            {project.tagline}
          </p>

          <p className="mt-5 text-sm leading-7 text-white/45 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <div className="mt-6">
          <ProjectTech stack={project.stack.slice(0, 6)} />
        </div>

        <div className="mt-auto pt-8">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="group/button flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-2.5 text-sm font-medium text-white/65 transition-all hover:border-cyan/20 hover:bg-cyan/[0.05] hover:text-white"
            >
              View case study

              <ArrowUpRight
                size={15}
                className="transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              />
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-2 py-2 text-sm text-white/35 transition-colors hover:text-cyan"
              >
                <ExternalLink size={15} />
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}