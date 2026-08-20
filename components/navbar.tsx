"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  {
    label: "Home",
    href: "#home",
    id: "home",
  },
  {
    label: "About",
    href: "#about",
    id: "about",
  },
  {
    label: "Skills",
    href: "#skills",
    id: "skills",
  },
  {
    label: "Projects",
    href: "#projects",
    id: "projects",
  },
  {
    label: "Journey",
    href: "#journey",
    id: "journey",
  },
  {
    label: "Contact",
    href: "#contact",
    id: "contact",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] =
    useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navigation
        .map((item) => document.getElementById(item.id))
        .filter(
          (section): section is HTMLElement =>
            Boolean(section)
        );

      const offset = window.innerHeight * 0.35;

      let current = "home";

      for (const section of sections) {
        if (
          section.getBoundingClientRect().top <= offset
        ) {
          current = section.id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  const closeMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{
          opacity: 0,
          y: -20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed left-0 right-0 top-0 z-50 px-4 pt-4"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 md:px-5 ${
            scrolled
              ? "border-white/10 bg-[#090A0F]/85 shadow-2xl shadow-black/30 backdrop-blur-xl"
              : "border-white/[0.06] bg-white/[0.025] backdrop-blur-md"
          }`}
        >
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label="Go to home"
          >
            <motion.div
              whileHover={{
                rotate: 4,
                scale: 1.05,
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/10"
            >
              <span className="bg-gradient-to-br from-cyan to-azure bg-clip-text text-sm font-bold text-transparent">
                DK
              </span>
            </motion.div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold tracking-wide text-white">
                Dhruv N K
              </p>

              <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                Developer
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const active =
                activeSection === item.id;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative rounded-lg px-3 py-2 text-sm transition-colors duration-300 ${
                    active
                      ? "text-white"
                      : "text-white/45 hover:text-white"
                  }`}
                >
                  {item.label}

                  {active && (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-cyan to-azure"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Dhruvkulkarn"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 hover:border-cyan/20 hover:bg-cyan/[0.05] hover:text-cyan sm:flex"
            >
              <Github size={17} />
            </a>

            <a
              href="https://www.linkedin.com/in/dhruv-n-k/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 hover:border-cyan/20 hover:bg-cyan/[0.05] hover:text-cyan sm:flex"
            >
              <Linkedin size={17} />
            </a>

            <a
              href="#contact"
              className="hidden rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition-all duration-300 hover:bg-cyan md:block"
            >
              Let&apos;s talk
            </a>

            <button
              type="button"
              onClick={() =>
                setMobileOpen((current) => !current)
              }
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white lg:hidden"
            >
              {mobileOpen ? (
                <X size={19} />
              ) : (
                <Menu size={19} />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -12,
            }}
            transition={{
              duration: 0.25,
            }}
            className="fixed left-4 right-4 top-[82px] z-40 rounded-2xl border border-white/10 bg-[#0D0F16]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className={`rounded-xl px-4 py-3 text-sm transition-colors ${
                    activeSection === item.id
                      ? "bg-cyan/[0.06] text-cyan"
                      : "text-white/60 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <a
                  href="https://github.com/Dhruvkulkarn"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm text-white/70"
                >
                  <Github size={16} />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/dhruv-n-k/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm text-white/70"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}