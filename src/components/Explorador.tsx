"use client";

import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";

export interface NodoExplorador {
  id: string;
  etiqueta: ReactNode;
  tecnologia: string;
  panel: ReactNode;
}

/**
 * Diagrama de arquitectura navegable: cada componente es una pestaña.
 * Los paneles llegan ya renderizados desde el servidor; aquí solo se elige cuál se ve.
 * Un enlace con #componente-<id> abre ese componente (lo usan las habilidades).
 */
export function Explorador({ nodos, titulo, ayuda }: { nodos: NodoExplorador[]; titulo: string; ayuda: string }) {
  const [activo, setActivo] = useState(nodos[0]?.id);
  const base = useId();
  const contenedor = useRef<HTMLDivElement>(null);
  const botones = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const desdeHash = () => {
      const id = window.location.hash.replace("#componente-", "");
      if (window.location.hash.startsWith("#componente-") && nodos.some((n) => n.id === id)) {
        setActivo(id);
        contenedor.current?.scrollIntoView({ block: "start" });
      }
    };
    desdeHash();
    window.addEventListener("hashchange", desdeHash);
    return () => window.removeEventListener("hashchange", desdeHash);
  }, [nodos]);

  // Flechas, Inicio y Fin mueven entre pestañas (patrón de pestañas de WAI-ARIA).
  const alTeclear = (e: KeyboardEvent<HTMLButtonElement>, indice: number) => {
    const ultimo = nodos.length - 1;
    const destino =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (indice + 1) % nodos.length
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (indice - 1 + nodos.length) % nodos.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? ultimo
              : null;
    if (destino === null) return;
    e.preventDefault();
    const id = nodos[destino].id;
    setActivo(id);
    botones.current[id]?.focus();
  };

  return (
    <div ref={contenedor} className="flex flex-col gap-6 rounded-2xl border border-borde bg-superficie p-5 sm:p-6">
      <div className="flex flex-col gap-1">
        <h3 className="font-mono text-sm font-medium text-suave">{titulo}</h3>
        <p className="text-sm text-tenue">{ayuda}</p>
      </div>

      <div role="tablist" aria-label={titulo} className="flex flex-wrap items-center gap-2">
        {nodos.map((n, i) => {
          const seleccionado = n.id === activo;
          return (
            <div key={n.id} className="flex min-w-0 flex-[1_1_10.5rem] items-center gap-2">
              <button
                ref={(el) => {
                  botones.current[n.id] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${n.id}`}
                aria-selected={seleccionado}
                aria-controls={`${base}-panel-${n.id}`}
                tabIndex={seleccionado ? 0 : -1}
                onClick={() => setActivo(n.id)}
                onKeyDown={(e) => alTeclear(e, i)}
                className={`flex min-h-[4.25rem] w-full min-w-0 flex-col justify-center gap-0.5 rounded-xl border px-4 py-3 text-left transition-colors ${
                  seleccionado
                    ? "border-enlace bg-accion-fondo"
                    : "border-borde bg-fondo hover:border-borde-fuerte hover:bg-superficie-2"
                }`}
              >
                <span className={`font-mono text-xs ${seleccionado ? "text-enlace" : "text-tenue"}`}>{n.tecnologia}</span>
                <span className="font-semibold text-texto">{n.etiqueta}</span>
              </button>
              {i < nodos.length - 1 && (
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hidden shrink-0 text-borde-fuerte sm:block"
                >
                  <path d="M6 3l5 5-5 5" />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {nodos.map((n) => (
        <div
          key={n.id}
          role="tabpanel"
          id={`${base}-panel-${n.id}`}
          aria-labelledby={`${base}-tab-${n.id}`}
          hidden={n.id !== activo}
          tabIndex={0}
          className="border-t border-borde pt-6 focus-visible:outline-offset-8"
        >
          {n.panel}
        </div>
      ))}
    </div>
  );
}
