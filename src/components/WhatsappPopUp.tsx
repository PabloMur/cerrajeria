"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import whatsapp from "../../public/whatsappPopup.svg";

export default function WhatsappPopup({ phone }: { phone: string }) {
  return (
    <motion.a
      href={`https://api.whatsapp.com/send?phone=${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-6 right-6 z-40 h-16 w-16 sm:h-20 sm:w-20"
      initial={{ opacity: 0, scale: 0, rotate: -45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 18 }}
    >
      {/* Anillo pulsante */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-1 rounded-full bg-green-500/40"
        animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 2 }}
      />
      <Image src={whatsapp} alt="" fill className="relative drop-shadow-xl" />
    </motion.a>
  );
}
