"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  X,
} from "lucide-react";

import ProjectTech from "@/components/project-tech";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.button
            type="button"
            aria-label="Close project details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] cursor-default bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.98,
            }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed left-1/2 top-1/2 z-[100] max-h-[86vh] w-[calc(100%-28px)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-white/10 bg-[#0D0F16]/95 shadow-2xl shadow-black/60 backdrop-blur-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.06] bg-[#0D0F16]/90 px-5 py-4 backdrop-blur-xl sm:px-7">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-cyan">
                  Project {project.number}
                </p>

                <h3 className="mt-1 text-lg font-semibold text-white">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-8 p-5 sm:p-7">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/30">
                  Overview
                </p>

                <h4 className="mt-3 text-2xl font-medium tracking-tight text-white">
                  {project.tagline}
                </h4>

                <p className="mt-4 text-sm leading-7 text-white/50 sm:text-base">
                  {project.description}
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/30">
                  Problem
                </p>

                <p className="mt-3 text-sm leading-7 text-white/50 sm:text-base">
                  {project.problem}
                </p>
              </div>

              <div>
                <p className="mb-4 text-sm uppercase tracking-[0.2em] text-white/30">
                  Technology
                </p>

                <ProjectTech stack={project.stack} />
              </div>

              <div>
                <p className="mb-4 text-sm uppercase tracking-[0.2em] text-white/30">
                  Key features
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-4"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-cyan"
                      />

                      <span className="text-sm leading-6 text-white/55">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-cyan"
                  >
                    View live project
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.07] hover:text-white"
                  >
                    <Github size={16} />
                    Source code
                  </a>
                )}

                {!project.liveUrl && !project.githubUrl && (
                  <div className="flex items-center gap-2 text-sm text-white/35">
                    <ExternalLink size={15} />
                    Deployment link coming soon
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}