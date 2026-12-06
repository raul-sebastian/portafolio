"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Monograma de la cabecera. En la portada tu nombre ya es el título principal,
// así que ahí solo va el monograma; en las demás páginas se agrega el nombre.
export function MarcaCabecera({ nombre, inicio }: { nombre: string; inicio: string }) {
  const enPortada = usePathname() === inicio;
  const iniciales = nombre
    .split(/\s+/)
    .map((parte) => parte[0])
    .join("")
    .toLowerCase();

  return (
    <Link href={inicio} aria-label={`${nombre}, inicio`} className="group inline-flex min-h-11 items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-lg border border-borde-fuerte font-mono text-sm font-medium text-menta group-hover:border-menta"
      >
        {iniciales}
      </span>
      {!enPortada && (
        <span aria-hidden="true" className="font-mono text-[0.9375rem] font-medium lowercase text-texto">
          {nombre}
        </span>
      )}
    </Link>
  );
}
