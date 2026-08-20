"use client";

import MouseGlow from "@/components/mouse-glow";
import ScrollProgress from "@/components/scroll-progress";

interface PortfolioShellProps {
  children: React.ReactNode;
}

export default function PortfolioShell({
  children,
}: PortfolioShellProps) {
  return (
    <>
      <ScrollProgress />
      <MouseGlow />

      <div className="relative z-10">
        {children}
      </div>
    </>
  );
}