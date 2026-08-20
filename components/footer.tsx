import {
  ArrowUp,
  Github,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-[#08090D]">
      <div className="section-container flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">
        <div>
          <p className="text-sm font-medium text-white/70">
            Dhruv N K
          </p>

          <p className="mt-1 text-xs text-white/25">
            Full-Stack Developer & Applied AI Engineer
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Dhruvkulkarn"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-white/40 transition-all hover:border-cyan/20 hover:text-cyan"
          >
            <Github size={16} />
          </a>

          <a
            href="https://www.linkedin.com/in/dhruv-n-k/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-white/40 transition-all hover:border-cyan/20 hover:text-cyan"
          >
            <Linkedin size={16} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-white/40 transition-all hover:border-cyan/20 hover:text-cyan"
          >
            <ArrowUp size={16} />
          </a>
        </div>

        <p className="text-xs text-white/20">
          © 2026 Dhruv N K
        </p>
      </div>
    </footer>
  );
}