"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";

const technologies = [
  "Next.js",
  "TypeScript",
  "FastAPI",
  "PostgreSQL",
  "Applied AI",
  "Three.js",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-background opacity-40"
      />

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-220px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-azure/[0.09] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="absolute -left-48 top-[35%] h-[420px] w-[420px] rounded-full bg-cyan/[0.06] blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="absolute -right-40 bottom-20 h-[380px] w-[380px] rounded-full bg-azure/[0.07] blur-[130px]"
      />

      <div className="section-container relative z-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/[0.06] px-4 py-2 text-xs font-medium tracking-wide text-cyan"
          >
            <Sparkles size={14} />

            <span>
              Building intelligent digital experiences
            </span>
          </motion.div>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.08,
            }}
            className="mb-4 text-sm uppercase tracking-[0.28em] text-white/40 sm:text-base"
          >
            Hello, I&apos;m Dhruv N K
          </motion.p>

          <motion.h1
            initial={{
              opacity: 0,
              y: 35,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-5xl text-balance text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[88px]"
          >
            I build software that
            <span className="text-gradient">
              {" "}
              thinks, moves & interacts.
            </span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="mt-7 max-w-2xl text-base leading-8 text-white/50 sm:text-lg"
          >
            Full-Stack Developer & Applied AI Engineer
            pursuing MCA, focused on building AI-powered
            products, interactive web applications and
            immersive digital systems.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.42,
            }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <motion.a
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              href="#projects"
              className="group flex min-w-[180px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-cyan"
            >
              Explore my work

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>

            <motion.a
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              href="mailto:dhruvnk2003@gmail.com"
              className="flex min-w-[180px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-6 py-3.5 text-sm font-medium text-white/75 backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
            >
              <Mail size={16} />
              Contact me
            </motion.a>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.65,
            }}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href="https://github.com/Dhruvkulkarn"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 transition-all hover:border-cyan/30 hover:bg-cyan/[0.07] hover:text-cyan"
            >
              <Github size={17} />
            </a>

            <a
              href="https://www.linkedin.com/in/dhruv-n-k/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 transition-all hover:border-cyan/30 hover:bg-cyan/[0.07] hover:text-cyan"
            >
              <Linkedin size={17} />
            </a>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.75,
            }}
            className="mt-14 flex max-w-3xl flex-wrap justify-center gap-2"
          >
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3.5 py-2 text-xs text-white/40"
              >
                {technology}
              </span>
            ))}
          </motion.div>

          <motion.a
            href="#about"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1,
              duration: 1,
            }}
            className="mt-16 flex flex-col items-center gap-3 text-white/30 transition-colors hover:text-white/70"
          >
            <span className="text-[10px] uppercase tracking-[0.24em]">
              Scroll to explore
            </span>

            <motion.div
              animate={{
                y: [0, 6, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown size={17} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}