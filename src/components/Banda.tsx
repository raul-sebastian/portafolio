import type { ReactNode } from "react";

// Tonos de cada nivel: entre más abajo, más oscuro. Los colores viven en globals.css.
const tonos = {
  n0: "",
  n1: "tono-n1",
  n2: "tono-n2",
  n3: "tono-n3",
} as const;

/**
 * Franja de ancho completo con su contenido centrado.
 */
export function Banda({
  tono,
  id,
  className = "",
  crecer = false,
  children,
}: {
  tono: keyof typeof tonos;
  id?: string;
  className?: string;
  /** Ocupa todo el alto libre de la página (la portada, que cabe en una pantalla). */
  crecer?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${tonos[tono]} ${crecer ? "flex flex-1 flex-col" : ""}`}>
      <div className={`relative mx-auto w-full max-w-6xl px-6 ${crecer ? "flex-1" : ""} ${className}`}>
        {children}
      </div>
    </section>
  );
}
