import type { ReactNode } from "react";

/**
 * Rótulo de profundidad: N0 es la superficie y cada sección baja un nivel.
 * Sin número (fuera de la portada) queda solo el nombre de la sección.
 */
export function Nivel({ n, children }: { n?: number; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-[0.8125rem] font-semibold">
      {n !== undefined && (
        <b className="border-[1.5px] border-current px-2 py-0.5 font-extrabold [font-stretch:125%]">N{n}</b>
      )}
      {children}
    </div>
  );
}
