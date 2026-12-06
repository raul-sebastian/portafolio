import Link from "next/link";

// Marca provisional mientras se elige el nombre de la marca: monograma en Archivo expandido,
// y en pantallas medianas en adelante, el nombre y el oficio.
export function MarcaCabecera({ nombre, oficio, inicio }: { nombre: string; oficio: string; inicio: string }) {
  const iniciales = nombre
    .split(/\s+/)
    .map((parte) => parte[0])
    .join("")
    .toLowerCase();

  return (
    <Link href={inicio} aria-label={`${nombre}, inicio`} className="inline-flex min-h-11 items-baseline gap-3">
      <b aria-hidden="true" className="text-[1.625rem] font-extrabold leading-none tracking-[-0.03em] [font-stretch:125%]">
        {iniciales}
      </b>
      <span aria-hidden="true" className="hidden text-sm text-suave md:inline">
        {nombre} · {oficio}
      </span>
    </Link>
  );
}
