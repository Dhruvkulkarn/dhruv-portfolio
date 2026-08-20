"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

import SectionHeading from "@/components/section-heading";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.05] py-28 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/[0.045] blur-[160px]"
      />

      <div className="section-container relative z-10">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something meaningful."
            description="I’m interested in opportunities where I can contribute to real products, learn from strong engineering teams and keep growing as a developer."
            align="center"
          />

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.75,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-12 rounded-3xl border border-white/[0.08] bg-[#11131C]/75 p-6 backdrop-blur-2xl sm:p-8"
          >
            <div className="grid gap-4 md:grid-cols-3">
              <a
                href="mailto:dhruvnk2003@gmail.com"
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/20 hover:bg-cyan/[0.04]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/15 bg-cyan/[0.06] text-cyan">
                  <Mail size={18} />
                </div>

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-white/25">
                  Email
                </p>

                <p className="mt-2 break-all text-sm text-white/70">
                  dhruvnk2003@gmail.com
                </p>

                <ArrowUpRight
                  size={15}
                  className="mt-4 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                />
              </a>

              <a
                href="https://github.com/Dhruvkulkarn"
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/20 hover:bg-cyan/[0.04]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/15 bg-cyan/[0.06] text-cyan">
                  <Github size={18} />
                </div>

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-white/25">
                  GitHub
                </p>

                <p className="mt-2 text-sm text-white/70">
                  Dhruvkulkarn
                </p>

                <ArrowUpRight
                  size={15}
                  className="mt-4 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/dhruv-n-k/"
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/20 hover:bg-cyan/[0.04]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/15 bg-cyan/[0.06] text-cyan">
                  <Linkedin size={18} />
                </div>

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-white/25">
                  LinkedIn
                </p>

                <p className="mt-2 text-sm text-white/70">
                  Dhruv N K
                </p>

                <ArrowUpRight
                  size={15}
                  className="mt-4 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                />
              </a>
            </div>

            <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row">
              <div>
                <p className="text-sm font-medium text-white">
                  Have an opportunity or project in mind?
                </p>

                <p className="mt-1 text-sm text-white/35">
                  Feel free to reach out directly.
                </p>
              </div>

              <motion.a
                whileHover={{
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                href="mailto:dhruvnk2003@gmail.com"
                className="group flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-cyan"
              >
                Start a conversation

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}