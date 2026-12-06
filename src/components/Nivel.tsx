import type { ReactNode } from "react";

/**
 * Rótulo de profundidad: N0 es la superficie y cada sección baja un nivel.
 * Sin número (fuera de la portada) queda solo el nombre de la sección.
 * En pantallas anchas, una muesca lo une a la regla de la izquierda.
 */
export function Nivel({ n, children }: { n?: number; children: ReactNode }) {
  return (
    <div className="relative flex items-center gap-3 text-[0.8125rem] font-semibold">
      <span aria-hidden="true" className="absolute -left-6 hidden h-[1.5px] w-4 bg-current xl:block" />
      {n !== undefined && (
        <b className="border-[1.5px] border-current px-2 py-0.5 font-extrabold [font-stretch:125%]">N{n}</b>
      )}
      {children}
    </div>
  );
}
