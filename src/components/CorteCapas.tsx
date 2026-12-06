import type { CSSProperties, ReactNode } from "react";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Capa = {
  nivel: string;
  nombre: string;
  nota: string;
  z: number;
  cara: string;
  canto: string;
  dibujo: ReactNode;
  /** Posición de la etiqueta en escritorio, en % del contenedor. */
  izquierda: number;
  arriba: number;
};

// Corte isométrico de un sistema: arriba lo que ve la gente, abajo lo que no se ve.
// El dibujo es decorativo; la lista de capas es lo que leen los lectores de pantalla.
export function CorteCapas({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const capas: Capa[] = [
    {
      nivel: "N0",
      nombre: t.capas.interfaz,
      nota: t.capas.interfazNota,
      z: 270,
      cara: "#fbf8f2",
      canto: "#d9d2c4",
      izquierda: 71,
      arriba: 4,
      dibujo: (
        <div className="absolute inset-[18px] border-[1.5px] border-texto bg-white">
          <div className="h-[22px] border-b-[1.5px] border-texto" />
          <i className="absolute left-4 top-10 h-[9px] w-[120px] bg-texto" />
          <i className="absolute left-4 top-[62px] h-[9px] w-[200px] bg-texto/25" />
          <i className="absolute left-4 top-20 h-[9px] w-[170px] bg-texto/25" />
          <i className="absolute left-4 top-28 h-[26px] w-20 bg-senal" />
        </div>
      ),
    },
    {
      nivel: "N1",
      nombre: t.capas.sesion,
      nota: t.capas.sesionNota,
      z: 180,
      cara: "#cfc5b3",
      canto: "#ab9f89",
      izquierda: 71,
      arriba: 18,
      dibujo: (
        <div className="absolute left-1/2 top-1/2 -m-[35px] size-[70px] rounded-full border-[3px] border-texto">
          <i className="absolute left-[62px] top-7 h-[9px] w-[90px] bg-texto" />
        </div>
      ),
    },
    {
      nivel: "N2",
      nombre: t.capas.permisos,
      nota: t.capas.permisosNota,
      z: 90,
      cara: "#8a7c66",
      canto: "#6b5f4c",
      izquierda: 71,
      arriba: 31,
      dibujo: (
        <div
          className="absolute inset-[22px] opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(#f0e9dc 2px, transparent 2px), linear-gradient(90deg, #f0e9dc 2px, transparent 2px)",
            backgroundSize: "40px 40px",
          }}
        />
      ),
    },
    {
      nivel: "N3",
      nombre: t.capas.datos,
      nota: t.capas.datosNota,
      z: 0,
      cara: "#2c261f",
      canto: "#1a1612",
      izquierda: 71,
      arriba: 44,
      dibujo: (
        <div className="absolute inset-[26px] grid grid-cols-3 gap-2.5">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="border-[1.5px] border-senal" />
          ))}
        </div>
      ),
    },
  ];

  return (
    <figure className="relative m-0 min-w-0">
      <div className="corte" aria-hidden="true">
        <div className="corte-pila">
          {/* Se pintan de abajo hacia arriba para que la interfaz quede encima. */}
          {[...capas].reverse().map((c) => (
            <div
              key={c.nivel}
              className="corte-capa"
              style={{ "--z": `${c.z}px`, "--cara": c.cara, "--canto-color": c.canto } as CSSProperties}
            >
              <div className="corte-cara">{c.dibujo}</div>
              <div className="corte-canto-a" />
              <div className="corte-canto-b" />
            </div>
          ))}
        </div>
      </div>

      <figcaption className="sr-only">{t.inicio.corte}</figcaption>
      {/* En escritorio cada etiqueta apunta a su capa; en pantallas chicas es una leyenda debajo. */}
      <ol className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-3 border-t-2 border-texto p-0 pt-4 text-[0.875rem] lg:contents">
        {capas.map((c) => (
          <li
            key={c.nivel}
            className="flex flex-col lg:absolute lg:top-(--y) lg:left-(--x) lg:z-10 lg:flex-row lg:items-center lg:gap-2.5 lg:whitespace-nowrap lg:before:h-[1.5px] lg:before:w-8 lg:before:bg-current lg:before:content-['']"
            style={{ "--x": `${c.izquierda}%`, "--y": `${c.arriba}%` } as CSSProperties}
          >
            <span className="flex flex-col">
              <span className="font-semibold">
                <b className="font-extrabold [font-stretch:125%]">{c.nivel}</b> {c.nombre}
              </span>
              <small className="text-[0.8125rem] leading-snug text-tenue">{c.nota}</small>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
