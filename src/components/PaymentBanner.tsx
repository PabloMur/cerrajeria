"use client";
import CustomTitle from "./ui/CustomTitle";
import { PaymentCard } from "@/components/cards/PaymentsCard";
import { Stagger, StaggerItem } from "./ui/Reveal";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const CashIcon = (
  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true" {...stroke}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M6 12h.01M18 12h.01" />
  </svg>
);

const BankIcon = (
  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true" {...stroke}>
    <path d="M3 10 12 4l9 6" />
    <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" />
    <path d="M3 20h18" />
  </svg>
);

const CardIcon = (
  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true" {...stroke}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20M6 15h4" />
  </svg>
);

export function PaymentsBanner() {
  return (
    <section
      className="bg-gray-50 w-full flex flex-col justify-center items-center px-6 py-24"
      id="pagos"
    >
      <CustomTitle eyebrow="Pagá como quieras" text={"Medios de pago aceptados"} />

      <Stagger className="grid grid-cols-1 md:grid-cols-3 w-full max-w-5xl gap-5 mt-10">
        <StaggerItem className="h-full">
          <PaymentCard title="Efectivo" description="Pago al contado, rápido y sin comisiones." icon={CashIcon} />
        </StaggerItem>
        <StaggerItem className="h-full">
          <PaymentCard
            title="Transferencia bancaria"
            description="Consultá el CBU al momento del servicio."
            icon={BankIcon}
          />
        </StaggerItem>
        <StaggerItem className="h-full">
          <PaymentCard
            title="Tarjetas de crédito y débito"
            description="Aceptamos Visa, Mastercard y más."
            icon={CardIcon}
          />
        </StaggerItem>
      </Stagger>
    </section>
  );
}
