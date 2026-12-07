import type { CSSProperties, ReactNode } from "react";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Capa = {
  nivel: string;
  nombre: string;
  nota: string;
  z: number;
  /** Cuánto se separa la capa al «respirar» (px): las de arriba se mueven más. */
  flote: number;
  cara: string;
  canto: string;
  /** Color de las aristas; por defecto oscuro, claro en la capa más honda. */
  linea?: string;
  dibujo: ReactNode;
  /** En escritorio, cuánto se separa la etiqueta del centro del dibujo, en px a escala 1
   *  (negativo: arriba). El CSS lo multiplica por la escala; la x también la calcula el CSS. */
  etiqueta: number;
};

// Corte isométrico de un sistema: arriba lo que ve la gente, abajo lo que no se ve.
// El dibujo es decorativo; la lista de capas es lo que leen los lectores de pantalla.
// Al cargar, las capas salen de una sola placa; luego respiran y, cada 10 s, se juntan y se
// vuelven a abrir. Los datos brillan sin parar.
// Con «reducir movimiento» activado, todo queda quieto.
export function CorteCapas({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const capas: Capa[] = [
    {
      nivel: "N0",
      nombre: t.capas.interfaz,
      nota: t.capas.interfazNota,
      z: 270,
      flote: 16,
      cara: "#eef1f8",
      canto: "#b9c2d9",
      etiqueta: -169,
      dibujo: (
        <div className="absolute inset-[18px] border-[1.5px] border-tinta bg-white">
          <div className="h-[22px] border-b-[1.5px] border-tinta" />
          <i className="absolute left-4 top-10 h-[9px] w-[120px] bg-tinta" />
          <i className="absolute left-4 top-[62px] h-[9px] w-[200px] bg-tinta/20" />
          <i className="absolute left-4 top-20 h-[9px] w-[170px] bg-tinta/20" />
          <i className="absolute left-4 top-28 h-[26px] w-20 bg-senal shadow-[0_0_16px_var(--color-senal)]" />
        </div>
      ),
    },
    {
      nivel: "N1",
      nombre: t.capas.sesion,
      nota: t.capas.sesionNota,
      z: 180,
      flote: 10,
      cara: "#9db0d8",
      canto: "#7488b8",
      etiqueta: -81,
      dibujo: (
        <div className="absolute left-1/2 top-1/2 -m-[35px] size-[70px] rounded-full border-[3px] border-tinta">
          <i className="absolute left-[62px] top-7 h-[9px] w-[90px] bg-tinta" />
        </div>
      ),
    },
    {
      nivel: "N2",
      nombre: t.capas.permisos,
      nota: t.capas.permisosNota,
      z: 90,
      flote: 5,
      cara: "#254fb5",
      canto: "#1b3c8c",
      etiqueta: 1,
      dibujo: (
        <div
          className="absolute inset-[22px] opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(#c7d4ff 2px, transparent 2px), linear-gradient(90deg, #c7d4ff 2px, transparent 2px)",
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
      flote: 0,
      cara: "#070b16",
      canto: "#04070f",
      linea: "rgb(157 176 216 / 0.4)",
      etiqueta: 83,
      dibujo: (
        <div className="absolute inset-[26px] grid grid-cols-3 gap-2.5 [background:radial-gradient(closest-side,rgb(255_184_102/0.16),transparent)]">
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className="corte-celda border-[1.5px] border-senal"
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </div>
      ),
    },
  ];

  return (
    <figure className="corte-figura relative m-0 grid min-w-0 mt-4 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 sm:mt-0 sm:block">
      <div className="corte" aria-hidden="true">
        <div className="corte-pila">
          {/* Se pintan de abajo hacia arriba para que la interfaz quede encima. */}
          {[...capas].reverse().map((c, orden) => (
            <div
              key={c.nivel}
              className="corte-capa"
              style={
                {
                  "--z": `${c.z}px`,
                  "--flote": `${c.flote}px`,
                  // La de arriba sale primero, para que nunca la tape una de abajo.
                  "--orden": capas.length - 1 - orden,
                  "--cara": c.cara,
                  "--canto-color": c.canto,
                  "--linea": c.linea,
                } as CSSProperties
              }
            >
              <div className="corte-cara">{c.dibujo}</div>
              <div className="corte-canto-a" />
              <div className="corte-canto-b" />
            </div>
          ))}
        </div>
      </div>

      <figcaption className="sr-only">{t.inicio.corte}</figcaption>
      {/* En escritorio cada etiqueta apunta a su capa; en tableta es una leyenda debajo y en celular va al lado. */}
      <ol className="m-0 grid list-none gap-y-3 border-l-2 border-texto p-0 pl-4 text-[0.875rem] sm:mt-0 sm:grid-cols-2 sm:gap-x-6 sm:border-l-0 sm:border-t-2 sm:pl-0 sm:pt-4 lg:contents">
        {capas.map((c, i) => (
          <li
            key={c.nivel}
            className="corte-etiqueta flex flex-col lg:absolute lg:top-[calc(50%+var(--y)*var(--escala))] lg:left-[calc(var(--izq)+201px*var(--escala))] lg:z-10 lg:flex-row lg:items-center lg:gap-2.5 lg:whitespace-nowrap lg:before:h-[1.5px] lg:before:w-8 lg:before:bg-current lg:before:content-['']"
            style={{ "--y": `${c.etiqueta}px`, "--i": i } as CSSProperties}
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
