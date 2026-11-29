"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSiteConfig } from "@/context/SiteConfigContext";

const inputClass =
	"w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-accent placeholder:text-gray-400 transition-colors focus:outline-none focus:bg-white focus:border-accent focus:ring-4 focus:ring-secondary/50";

export default function ContactForm() {
	const { config } = useSiteConfig();
	const [form, setForm] = useState({ nombre: "", telefono: "", mensaje: "" });
	const [sent, setSent] = useState(false);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const text = encodeURIComponent(
			`Hola, soy ${form.nombre}. Mi teléfono es ${form.telefono}. ${form.mensaje}`
		);
		window.open(`https://wa.me/${config.phone}?text=${text}`, "_blank");
		setSent(true);
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="h-full flex flex-col gap-5 w-full bg-white rounded-3xl shadow-xl ring-1 ring-black/5 p-8"
		>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
				<div className="flex flex-col gap-1.5">
					<label htmlFor="nombre" className="text-sm font-semibold text-gray-700">
						Nombre
					</label>
					<input
						id="nombre"
						type="text"
						placeholder="Tu nombre"
						required
						value={form.nombre}
						onChange={(e) => setForm({ ...form, nombre: e.target.value })}
						className={inputClass}
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label htmlFor="telefono" className="text-sm font-semibold text-gray-700">
						Teléfono
					</label>
					<input
						id="telefono"
						type="tel"
						placeholder="Tu número"
						required
						value={form.telefono}
						onChange={(e) => setForm({ ...form, telefono: e.target.value })}
						className={inputClass}
					/>
				</div>
			</div>

			<div className="flex flex-col gap-1.5 flex-1">
				<label htmlFor="mensaje" className="text-sm font-semibold text-gray-700">
					Mensaje
				</label>
				<textarea
					id="mensaje"
					placeholder="¿En qué te podemos ayudar?"
					required
					rows={5}
					value={form.mensaje}
					onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
					className={`${inputClass} resize-none flex-1`}
				/>
			</div>

			<motion.button
				type="submit"
				whileHover={{ scale: 1.02 }}
				whileTap={{ scale: 0.98 }}
				className="bg-secondary text-accent font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
			>
				Enviar por WhatsApp
			</motion.button>

			<AnimatePresence>
				{sent && (
					<motion.p
						initial={{ opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0 }}
						className="text-green-700 text-center text-sm font-medium"
						role="status"
					>
						¡Gracias! Te redirigimos a WhatsApp.
					</motion.p>
				)}
			</AnimatePresence>
		</form>
	);
}
