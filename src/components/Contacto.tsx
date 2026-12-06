import type { ReactNode } from "react";
import { perfil } from "@/content";
import { esPendiente } from "@/content/pendiente";
import type { Pendiente } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { titulo2 } from "./estilos";
import { Nivel } from "./Nivel";
import { MarcaPendiente, Txt } from "./Txt";

function Fila({ nombre, children }: { nombre: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-borde py-4 sm:flex-row sm:items-baseline sm:gap-x-6">
      <dt className="w-24 shrink-0 font-mono text-xs uppercase tracking-[0.06em] text-tenue">{nombre}</dt>
      <dd className="m-0 min-w-0 break-words">{children}</dd>
    </div>
  );
}

function Valor({ v, href }: { v: string | Pendiente; href?: (s: string) => string }) {
  if (esPendiente(v)) return <MarcaPendiente nota={v.nota} />;
  return (
    <a href={href ? href(v) : v} className="font-mono text-[0.9375rem] text-enlace hover:text-enlace-hover">
      {v.replace(/^https?:\/\/(www\.)?/, "")}
    </a>
  );
}

/** `principal`: es el contenido de la página /contacto/ (título h1 y texto para ambos públicos). */
export function Contacto({ idioma, nivel, principal = false }: { idioma: Idioma; nivel?: number; principal?: boolean }) {
  const t = ui(idioma).contacto;
  const { correo, github, linkedin, cv } = perfil.contacto;
  return (
    <section
      id="contacto"
      className={`grid scroll-mt-6 gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] ${principal ? "pt-10 sm:pt-14" : "pt-24"}`}
    >
      <div className="flex min-w-0 flex-col gap-4">
        <Nivel n={nivel}>{t.eyebrow}</Nivel>
        {principal ? (
          <h1 className={`${titulo2} mt-1`}>{t.titulo}</h1>
        ) : (
          <h2 className={`${titulo2} mt-1`}>{t.titulo}</h2>
        )}
        <p className="m-0 max-w-[40ch] text-[1.0625rem] text-suave">{principal ? t.ayudaPagina : t.ayuda}</p>
      </div>
      <dl className="m-0 flex min-w-0 flex-col self-end border-t-2 border-texto">
        <Fila nombre={t.correo}>
          <Valor v={correo} href={(s) => `mailto:${s}`} />
        </Fila>
        <Fila nombre={t.github}>
          <Valor v={github} />
        </Fila>
        {linkedin !== undefined && (
          <Fila nombre={t.linkedin}>
            <Valor v={linkedin} />
          </Fila>
        )}
        <Fila nombre={t.cv}>
          {esPendiente(cv) ? (
            <MarcaPendiente nota={cv.nota} />
          ) : (
            <a href={cv} className="font-mono text-[0.9375rem] text-enlace hover:text-enlace-hover">
              {t.cvDescargar}
            </a>
          )}
        </Fila>
      </dl>
    </section>
  );
}
