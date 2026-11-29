"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Barra amarilla fija arriba que muestra cuánto se scrolleó la página. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-secondary origin-left z-[60]"
    />
  );
}
