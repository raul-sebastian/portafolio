import Link from "next/link";

// Marca provisional mientras se elige el nombre de la marca: monograma en Archivo expandido,
// y en pantallas medianas en adelante, el nombre y el oficio. El monograma viene de
// perfil.marca, separado del nombre, para cambiarlo por el logo cuando exista.
export function MarcaCabecera({
  nombre,
  monograma,
  oficio,
  inicio,
}: {
  nombre: string;
  monograma: string;
  oficio: string;
  inicio: string;
}) {
  return (
    <Link href={inicio} aria-label={`${nombre}, inicio`} className="inline-flex min-h-11 items-baseline gap-3">
      <b aria-hidden="true" className="text-[1.625rem] font-extrabold leading-none tracking-[-0.03em] [font-stretch:125%]">
        {monograma}
      </b>
      <span aria-hidden="true" className="hidden text-sm text-suave md:inline">
        {nombre} · {oficio}
      </span>
    </Link>
  );
}
