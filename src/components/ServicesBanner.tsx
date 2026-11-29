"use client";
import { ServiceCard } from "./Cards";
import CustomTitle from "./ui/CustomTitle";
import { Stagger, StaggerItem } from "./ui/Reveal";
import urgencias from "../../public/urgencias.jpg";
import reparaciones from "../../public/reparacion.jpg";
import duplicado from "../../public/duplicado.jpg";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { StaticImageData } from "next/image";

const SERVICE_IMAGES: StaticImageData[] = [reparaciones, urgencias, duplicado];

export function ServicesBanner() {
  const { config } = useSiteConfig();

  return (
    <section
      className="bg-white w-full flex flex-col justify-center items-center px-6 py-24"
      id="servicios"
    >
      <CustomTitle eyebrow="Qué hacemos" text={"Nuestros Servicios"} />

      <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl gap-6 mt-10">
        {config.services.map((service, i) => (
          <StaggerItem key={i} className="h-full">
            <ServiceCard
              index={i + 1}
              image={SERVICE_IMAGES[i % SERVICE_IMAGES.length]}
              title={service.title}
              description={service.description}
            />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
