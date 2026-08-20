"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function MouseGlow() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });

      setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: position.x - 180,
        y: position.y - 180,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 22,
        mass: 0.4,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[360px] w-[360px] rounded-full bg-cyan/[0.045] blur-[90px] lg:block"
    />
  );
}