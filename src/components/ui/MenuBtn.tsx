"use client";
import { motion } from "framer-motion";

type MenuBtnProps = {
  open: boolean;
  onToggle: () => void;
};

/** Botón hamburguesa que se transforma en cruz. */
export default function MenuBtn({ open, onToggle }: MenuBtnProps) {
  const bar = "block absolute left-2 right-2 h-0.5 bg-accent rounded-full";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={open ? "Cerrar menú" : "Abrir menú"}
      aria-expanded={open}
      className="relative h-11 w-11 sm:hidden"
    >
      <motion.span className={bar} style={{ top: 14 }} animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} />
      <motion.span className={bar} style={{ top: 21 }} animate={{ opacity: open ? 0 : 1 }} />
      <motion.span className={bar} style={{ top: 28 }} animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} />
    </button>
  );
}
