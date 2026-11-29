"use client";
import { motion } from "framer-motion";

type CustomTitleProps = {
  text: string;
  eyebrow?: string;
  light?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CustomTitle({ text, eyebrow, light = false }: CustomTitleProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 mb-4"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ show: { transition: { staggerChildren: 0.1 } } }}
    >
      {eyebrow && (
        <motion.span
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
          className={`text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-secondary" : "text-gray-500"}`}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
        className={`font-extrabold text-3xl sm:text-5xl tracking-tight text-center ${
          light ? "text-white" : "text-accent"
        }`}
      >
        {text}
      </motion.h2>
      <motion.div
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, ease: EASE, delay: 0.15 } } }}
        className="w-16 h-1.5 bg-secondary rounded-full origin-center"
      />
    </motion.div>
  );
}
