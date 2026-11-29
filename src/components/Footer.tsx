"use client";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { Stagger, StaggerItem } from "./ui/Reveal";

const linkClass = "text-gray-400 hover:text-secondary text-sm transition-colors duration-150 w-fit";

const Footer = () => {
  const { config } = useSiteConfig();

  return (
    <footer className="bg-[#1f1f1f] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">
          <StaggerItem className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold text-secondary">Cerrajería La Torre</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Servicio de cerrajería profesional y confiable en Mar del Plata, las 24 horas.
            </p>
          </StaggerItem>

          <StaggerItem className="flex flex-col gap-2">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-[0.2em] mb-2">Navegación</h3>
            {[
              { href: "#servicios", label: "Servicios" },
              { href: "#pagos", label: "Medios de pago" },
              { href: "#about", label: "Nosotros" },
              { href: "#contacto", label: "Contacto" },
            ].map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </StaggerItem>

          <StaggerItem className="flex flex-col gap-2">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-[0.2em] mb-2">Contacto</h3>
            <a href={`tel:+${config.phone}`} className={linkClass}>
              {config.phoneDisplay}
            </a>
            <a href={`https://wa.me/${config.phone}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp
            </a>
            <span className="text-gray-400 text-sm">{config.address}</span>
          </StaggerItem>
        </Stagger>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Cerrajería La Torre. Todos los derechos reservados.
          </p>
          <a href="#home" className="text-gray-500 hover:text-secondary text-sm transition-colors">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
