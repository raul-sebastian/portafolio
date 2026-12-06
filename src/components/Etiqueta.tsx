import type { ReactNode } from "react";

/** Rótulo pequeño en mayúsculas que encabeza cada sección. */
export function Etiqueta({ children, acento = false }: { children: ReactNode; acento?: boolean }) {
  return (
    <div className={`font-mono text-xs uppercase tracking-[0.08em] ${acento ? "text-enlace" : "text-tenue"}`}>
      {children}
    </div>
  );
}
