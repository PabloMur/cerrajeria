import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 group" aria-label="Cerrajería La Torre, inicio">
      <span className="h-9 w-9 rounded-xl bg-accent text-secondary flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-8deg]">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="7.5" cy="15.5" r="4.5" />
          <path d="m10.7 12.3 9.8-9.8M17 6l3 3M14.5 8.5l2 2" />
        </svg>
      </span>
      <span className="text-accent font-extrabold text-lg sm:text-xl tracking-tight">Cerrajería La Torre</span>
    </Link>
  );
}
