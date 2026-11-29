"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./ui/Logo";
import NavigationLink from "./ui/NavigationLink";
import MenuBtn from "./ui/MenuBtn";
import DesktopMenu from "./DesktopMenu";
import { NAV_LINKS, useActiveSection } from "@/hooks";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l.href.slice(1)));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-secondary w-full fixed top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-none"
      }`}
    >
      <div
        className={`flex justify-between items-center w-full px-6 max-w-6xl mx-auto transition-[padding] duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <Logo />
        <MenuBtn open={open} onToggle={() => setOpen((o) => !o)} />
        <DesktopMenu active={active} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100svh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bg-secondary w-full absolute top-full left-0 overflow-hidden sm:hidden"
          >
            <motion.ul
              className="flex flex-col justify-center items-center gap-8 pt-16"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            >
              {NAV_LINKS.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                >
                  <NavigationLink
                    href={link.href}
                    text={link.text}
                    active={active === link.href.slice(1)}
                    large
                    handleClick={() => setOpen(false)}
                  />
                </motion.div>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
