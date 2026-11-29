"use client";
import { MotionConfig } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsappPopup from "@/components/WhatsappPopUp";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { SiteConfigProvider, useSiteConfig } from "@/context/SiteConfigContext";

function LayoutInner({ children }: { children: React.ReactNode }) {
  const { config } = useSiteConfig();
  return (
    <div className="overflow-x-clip">
      <ScrollProgress />
      <Navigation />
      {children}
      <Footer />
      <WhatsappPopup phone={config.phone} />
    </div>
  );
}

export default function CustomLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteConfigProvider>
      {/* Respeta "reducir movimiento" del sistema operativo */}
      <MotionConfig reducedMotion="user">
        <LayoutInner>{children}</LayoutInner>
      </MotionConfig>
    </SiteConfigProvider>
  );
}
