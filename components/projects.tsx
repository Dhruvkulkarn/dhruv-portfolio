"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import ProjectCard from "@/components/project-card";
import ProjectModal from "@/components/project-modal";
import SectionHeading from "@/components/section-heading";
import { projects, type Project } from "@/data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  return (
    <>
      <section
        id="projects"
        className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-cyan/[0.035] blur-[150px]"
        />

        <div className="section-container relative z-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects built to solve real problems."
              description="A collection of AI-powered platforms, full-stack systems and interactive applications built while exploring modern product engineering."
            />

            <motion.div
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
                duration: 0.65,
                delay: 0.15,
              }}
              className="lg:text-right"
            >
              <p className="text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                04
              </p>

              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/30">
                Core projects
              </p>
            </motion.div>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={setSelectedProject}
              />
            ))}
          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
            className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-medium text-white">
                More code on GitHub
              </p>

              <p className="mt-1 text-sm text-white/35">
                Explore repositories, experiments and ongoing development.
              </p>
            </div>

            <a
              href="https://github.com/Dhruvkulkarn"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-medium text-white/65 transition-all hover:border-cyan/20 hover:text-cyan"
            >
              github.com/Dhruvkulkarn
            </a>
          </motion.div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}