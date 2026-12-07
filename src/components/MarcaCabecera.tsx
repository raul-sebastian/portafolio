import Link from "next/link";
import { Isotipo } from "./Isotipo";

// Marca de la cabecera: el isotipo de capas y, en pantallas medianas en adelante, el nombre y el oficio.
export function MarcaCabecera({ nombre, oficio, inicio }: { nombre: string; oficio: string; inicio: string }) {
  return (
    <Link href={inicio} aria-label={`${nombre}, inicio`} className="inline-flex min-h-11 items-center gap-3">
      <Isotipo className="h-8 w-auto shrink-0" />
      <span aria-hidden="true" className="hidden text-sm text-suave md:inline">
        {nombre} · {oficio}
      </span>
    </Link>
  );
}
