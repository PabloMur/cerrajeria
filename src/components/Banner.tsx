"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import css from "@/styles/banner.module.css";
import CustomTitle from "./ui/CustomTitle";
import ContactBlister from "./ContactBlister";
import UrgentBtn from "./buttons/UrgentBtn";
import LocationMap from "./LocationMap";
import AttentionStatus from "./ui/AttentionStatus";
import ContactForm from "./forms/ContactForm";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import { useSiteConfig } from "@/context/SiteConfigContext";

const EASE = [0.22, 1, 0.36, 1] as const;

function CountUp({ target, suffix }: { target: number; suffix: string }) {
	const [count, setCount] = useState(0);
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, amount: 0.5 });

	useEffect(() => {
		if (!inView) return;
		const duration = 1400;
		const start = performance.now();
		let frame: number;
		const tick = (now: number) => {
			const p = Math.min((now - start) / duration, 1);
			const eased = 1 - Math.pow(1 - p, 3);
			setCount(Math.round(target * eased));
			if (p < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [inView, target]);

	return <span ref={ref}>{count}{suffix}</span>;
}

const heroItem = {
	hidden: { opacity: 0, y: 30 },
	show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function HomePageBanner() {
	const { config } = useSiteConfig();
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
	const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
	const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
	const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

	return (
		<section
			ref={ref}
			className="relative min-h-[100svh] w-full flex flex-col justify-center items-center overflow-hidden"
			id="home"
		>
			{/* Fondo con parallax */}
			<motion.div
				aria-hidden="true"
				className={`${css.banner} absolute inset-0`}
				style={{ y: bgY, scale: 1.15 }}
			/>
			<div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />

			<motion.div
				style={{ y: contentY, opacity: contentOpacity }}
				className="relative z-10 flex flex-col justify-center items-center gap-6 px-6 pt-28 pb-20 text-center max-w-3xl"
				initial="hidden"
				animate="show"
				variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
			>
				<motion.p
					variants={heroItem}
					className="text-secondary font-semibold text-xs sm:text-sm uppercase tracking-[0.25em]"
				>
					Cerrajería 24 horas · Mar del Plata
				</motion.p>
				<motion.h1
					variants={heroItem}
					className="text-white text-4xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight"
				>
					Abrimos puertas,
					<br />
					<span className="text-secondary">cerramos preocupaciones.</span>
				</motion.h1>
				<motion.p variants={heroItem} className="text-gray-200 text-base sm:text-lg max-w-xl">
					Servicio de cerrajería profesional y de confianza. Respondemos rápido cuando más lo necesitás.
				</motion.p>

				<motion.div variants={heroItem}>
					<AttentionStatus />
				</motion.div>

				<motion.div variants={heroItem} className="flex flex-col sm:flex-row items-center gap-4">
					<UrgentBtn />
					<a
						href={`tel:+${config.phone}`}
						className="text-white font-semibold px-6 py-3 rounded-full border-2 border-white/40 hover:border-white hover:bg-white/10 transition-colors"
					>
						Llamar ahora
					</a>
				</motion.div>
			</motion.div>

			{/* Indicador de scroll */}
			<motion.a
				href="#servicios"
				aria-label="Ir a servicios"
				className="absolute bottom-8 z-10 flex h-11 w-7 items-start justify-center rounded-full border-2 border-white/50 p-1.5"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 1.4, duration: 0.6 }}
			>
				<motion.span
					className="block h-2 w-1 rounded-full bg-secondary"
					animate={{ y: [0, 14, 0] }}
					transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
				/>
			</motion.a>
		</section>
	);
}

export function AboutBanner() {
	const { config } = useSiteConfig();

	const stats = [
		{ label: "Años de experiencia", target: config.stats.years, suffix: "+" },
		{ label: "Clientes satisfechos", target: config.stats.clients, suffix: "+" },
		{ label: "Disponibilidad", target: null as null, display: "24/7" },
	];

	return (
		<section
			className="bg-accent w-full flex flex-col justify-center items-center px-6 py-24 relative overflow-hidden"
			id="about"
		>
			<div
				aria-hidden="true"
				className="absolute -top-32 -right-32 h-96 w-96 rounded-full border-[48px] border-secondary/5"
			/>
			<CustomTitle eyebrow="Sobre nosotros" text={"Quiénes Somos"} light />
			<div className="flex flex-col md:flex-row gap-12 mt-8 max-w-5xl w-full items-center relative">
				<Reveal direction="right" className="md:w-1/2">
					<p className="text-gray-300 text-base sm:text-lg leading-relaxed">{config.about}</p>
				</Reveal>
				<Stagger className="md:w-1/2 w-full grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-4" stagger={0.15}>
					{stats.map((stat) => (
						<StaggerItem key={stat.label}>
							<div className="flex items-center gap-5 bg-white/5 rounded-2xl p-5 border border-white/10 hover:border-secondary/40 transition-colors">
								<span className="text-secondary font-extrabold text-4xl tabular-nums min-w-[96px]">
									{stat.target !== null ? (
										<CountUp target={stat.target} suffix={stat.suffix} />
									) : (
										stat.display
									)}
								</span>
								<span className="text-gray-300 text-sm">{stat.label}</span>
							</div>
						</StaggerItem>
					))}
				</Stagger>
			</div>
		</section>
	);
}

export function LocationBanner() {
	const { config } = useSiteConfig();
	return (
		<section
			className="bg-white w-full flex flex-col justify-center items-center px-6 py-24"
			id="location"
		>
			<CustomTitle eyebrow="Ubicación" text={"Dónde encontrarnos"} />
			<Reveal delay={0.1}>
				<p className="text-gray-600 text-center max-w-md mb-10">
					Estamos en {config.address}, en pleno centro de la ciudad: en minutos podemos estar ahí para
					asistirte.
				</p>
			</Reveal>
			<Reveal scale distance={60} className="w-full max-w-5xl">
				<div className="w-full h-[360px] sm:h-[440px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
					<LocationMap />
				</div>
			</Reveal>
		</section>
	);
}

export function ContactBanner() {
	return (
		<section
			className="bg-gray-50 w-full flex flex-col justify-start items-center py-24 px-6"
			id="contacto"
		>
			<CustomTitle eyebrow="Contacto" text={"Contactanos"} />
			<div className="flex flex-col md:flex-row justify-center items-stretch w-full max-w-5xl gap-8 mt-8">
				<Reveal direction="right" className="md:w-5/12 w-full">
					<ContactBlister />
				</Reveal>
				<Reveal direction="left" delay={0.1} className="md:w-7/12 w-full">
					<ContactForm />
				</Reveal>
			</div>
		</section>
	);
}
