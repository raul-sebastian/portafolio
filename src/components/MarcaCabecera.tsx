import Link from "next/link";
import { Isotipo } from "./Isotipo";

// Marca de la cabecera: el isotipo de capas y, en pantallas grandes, el nombre y el oficio.
// La etiqueta empieza con el texto visible (WCAG 2.5.3): quien usa control por voz dice lo que ve.
export function MarcaCabecera({ nombre, oficio, inicio }: { nombre: string; oficio: string; inicio: string }) {
  return (
    <Link href={inicio} aria-label={`${nombre} · ${oficio}, inicio`} className="inline-flex min-h-11 items-center gap-3">
      <Isotipo className="h-8 w-auto shrink-0" />
      <span aria-hidden="true" className="hidden text-sm text-suave lg:inline">
        {nombre} · {oficio}
      </span>
    </Link>
  );
}
