"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

interface AnimatedStatProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedStat({ value, suffix = "", duration = 1.4, className = "" }: AnimatedStatProps) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const controls = animate(mv, value, { duration, ease: "easeOut" });
    const unsub = mv.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [value, duration, mv]);
  return <motion.span className={className}>{Math.round(display)}{suffix}</motion.span>;
}
