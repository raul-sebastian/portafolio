"use client";

import { usePathname } from "next/navigation";

// «Volver arriba» solo tiene sentido en páginas largas: la portada cabe en una pantalla.
export function EnlaceArriba({ texto, portada }: { texto: string; portada: string }) {
  if (usePathname() === portada) return null;
  return (
    <a href="#contenido" className="inline-flex min-h-11 items-center hover:text-texto">
      {texto} <span aria-hidden="true">&nbsp;↑</span>
    </a>
  );
}
