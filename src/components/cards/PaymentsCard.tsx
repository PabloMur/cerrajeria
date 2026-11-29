"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type PaymentCardType = {
  title: string;
  description: string;
  icon: ReactNode;
};

export function PaymentCard({ title, description, icon }: PaymentCardType) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group h-full bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 p-7 flex flex-col items-start gap-5"
    >
      <div className="w-14 h-14 rounded-2xl bg-secondary text-accent flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
        {icon}
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-accent font-bold text-lg leading-snug">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
