"use client";

import { useEffect, useState } from "react";

const AttentionStatus = () => {
  const [servicioActivo, setServicioActivo] = useState<boolean | null>(null);

  const fetchStatus = async () => {
    try {
      const res = await fetch("https://backend-cerrajeria.vercel.app/api/service");
      const data = await res.json();
      setServicioActivo(data.servicio ?? false);
    } catch (err) {
      console.error("Error fetching status:", err);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  const loading = servicioActivo === null;

  return (
    <div
      role="status"
      className="bg-black/80 backdrop-blur text-white pl-3 pr-4 py-1.5 rounded-full text-sm flex items-center gap-2 ring-1 ring-white/10"
    >
      <span className="relative flex h-2.5 w-2.5">
        {!loading && (
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${
              servicioActivo ? "bg-green-400" : "bg-red-400"
            }`}
          />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            loading ? "bg-gray-400" : servicioActivo ? "bg-green-400" : "bg-red-400"
          }`}
        />
      </span>
      <span>{loading ? "Consultando disponibilidad…" : servicioActivo ? "Técnicos disponibles" : "Técnicos ocupados"}</span>
    </div>
  );
};

export default AttentionStatus;
