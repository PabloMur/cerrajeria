"use client";

import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";

type ServiceCardType = {
  title: string;
  description: string;
  image: StaticImageData;
  index?: number;
};

export function ServiceCard({ title, description, image, index }: ServiceCardType) {
  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group h-full bg-accent rounded-3xl overflow-hidden shadow-xl flex flex-col"
    >
      <div className="relative w-full h-[220px] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-accent via-accent/20 to-transparent" />
        {index !== undefined && (
          <span className="absolute top-4 left-4 h-10 w-10 rounded-full bg-secondary text-accent font-extrabold text-sm flex items-center justify-center">
            {String(index).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="p-7 flex flex-col gap-3 flex-1">
        <h3 className="text-white font-bold text-xl leading-snug">{title}</h3>
        <motion.div
          className="h-0.5 bg-secondary rounded-full origin-left"
          variants={{ rest: { width: 32 }, hover: { width: 72 } }}
          transition={{ duration: 0.4 }}
        />
        <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.article>
  );
}
