"use client";
import Image from "next/image";
import whastappGreen from "../../../public/whatsappgreen.svg";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function UrgentBtn() {
  const { config } = useSiteConfig();
  const text = encodeURIComponent("Me gustaría saber el precio del servicio de urgencias");

  return (
    <a
      href={`https://wa.me/${config.phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 bg-secondary text-accent font-bold text-lg px-7 py-3.5 rounded-full shadow-[0_10px_30px_-8px_rgba(255,230,0,0.6)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-8px_rgba(255,230,0,0.8)]"
    >
      <span>Tengo una urgencia</span>
      <span className="h-8 w-8 rounded-full bg-accent flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
        <Image src={whastappGreen} alt="" height={20} width={20} />
      </span>
    </a>
  );
}
