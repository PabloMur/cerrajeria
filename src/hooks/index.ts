"use client";
import { useEffect, useState } from "react";

export const NAV_LINKS = [
  { href: "#home", text: "Inicio" },
  { href: "#servicios", text: "Servicios" },
  { href: "#pagos", text: "Medios de pago" },
  { href: "#about", text: "Nosotros" },
  { href: "#location", text: "Ubicación" },
  { href: "#contacto", text: "Contacto" },
];

/** Devuelve el id de la sección que está ocupando el centro de la pantalla. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    key.split(",").forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);

  return active;
}
