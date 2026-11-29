"use client";
import Image from "next/image";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function ContactBlister() {
	const { config } = useSiteConfig();

	const channels = [
		{
			href: `https://wa.me/${config.phone}?text=Hola%2C%20quisiera%20consultar%20sobre%20sus%20servicios`,
			icon: "/whatsapp.svg",
			label: "WhatsApp",
			detail: "Respuesta inmediata",
			external: true,
		},
		{ href: `tel:+${config.phone}`, icon: null, label: "Teléfono", detail: config.phoneDisplay, external: false },
		{ href: `mailto:${config.email}`, icon: "/email.svg", label: "Email", detail: config.email, external: false },
	];

	return (
		<div className="h-full bg-accent text-white rounded-3xl p-8 flex flex-col gap-8">
			<div className="flex flex-col gap-2">
				<h3 className="text-2xl font-bold">Hablemos</h3>
				<p className="text-gray-300 text-sm leading-relaxed">
					Escribinos o llamanos directamente. Atendemos urgencias las 24 horas.
				</p>
			</div>

			<ul className="flex flex-col gap-3">
				{channels.map((c) => (
					<li key={c.label}>
						<a
							href={c.href}
							target={c.external ? "_blank" : undefined}
							rel={c.external ? "noopener noreferrer" : undefined}
							className="group flex items-center gap-4 rounded-2xl p-3 -mx-3 hover:bg-white/5 transition-colors"
						>
							<span className="h-11 w-11 shrink-0 rounded-xl bg-secondary flex items-center justify-center">
								{c.icon ? (
									<Image src={c.icon} alt="" width={22} height={22} />
								) : (
									<svg viewBox="0 0 24 24" className="w-5 h-5 text-accent" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
									</svg>
								)}
							</span>
							<span className="flex flex-col min-w-0">
								<span className="text-xs uppercase tracking-wider text-gray-400">{c.label}</span>
								<span className="font-semibold truncate group-hover:text-secondary transition-colors">
									{c.detail}
								</span>
							</span>
						</a>
					</li>
				))}
			</ul>

			<div className="mt-auto flex flex-col gap-3">
				<span className="text-xs uppercase tracking-wider text-gray-400">Seguinos</span>
				<div className="flex items-center gap-3">
					{[
						{ href: config.facebook, icon: "/facebook.svg", label: "Facebook" },
						{ href: config.instagram, icon: "/instagram.svg", label: "Instagram" },
					].map((s) => (
						<a
							key={s.label}
							href={s.href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={s.label}
							className="h-11 w-11 rounded-xl bg-white flex items-center justify-center hover:-translate-y-1 transition-transform"
						>
							<Image src={s.icon} alt="" width={24} height={24} />
						</a>
					))}
				</div>
			</div>
		</div>
	);
}
