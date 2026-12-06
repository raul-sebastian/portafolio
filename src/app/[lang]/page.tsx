import Link from "next/link";
import { Contacto } from "@/components/Contacto";
import { CorteCapas } from "@/components/CorteCapas";
import { Etiqueta } from "@/components/Etiqueta";
import { Habilidades } from "@/components/Habilidades";
import { Insignia } from "@/components/Insignia";
import { MarcaPendiente, Txt } from "@/components/Txt";
import { otrosProyectos, perfil, proyectoDestacado } from "@/content";
import { esPendiente } from "@/content/pendiente";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const titulo2 = "text-[clamp(1.625rem,3.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.015em]";

export default async function Inicio({ params }: { params: Promise<{ lang: string }> }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma);
  const p = proyectoDestacado;
  const { cv } = perfil.contacto;

  return (
    <>
      {/* Superficie (N0): lo que hace, quién es y la ilustración de lo que hay debajo. */}
      <section className="mx-auto w-full max-w-6xl px-6 pb-16 pt-8 sm:pt-12">
        <div className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-6">
            <div className="flex items-center gap-3 text-[0.8125rem] font-semibold">
              <b className="border-[1.5px] border-texto px-2 py-0.5 font-extrabold [font-stretch:125%]">N0</b>
              {t.inicio.nivel}
            </div>
            <h1 className="m-0 text-[clamp(2.75rem,7.4vw,4.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em] [font-stretch:120%]">
              <Txt t={perfil.lema.linea1} idioma={idioma} />{" "}
              <span className="block text-transparent [-webkit-text-stroke:2px_var(--color-texto)]">
                <Txt t={perfil.lema.linea2} idioma={idioma} />
              </span>
            </h1>
            <div className="flex max-w-[34rem] flex-col gap-3 text-[1.125rem] leading-relaxed text-suave">
              <p className="m-0 font-semibold text-texto">
                <Txt t={perfil.presentacion} idioma={idioma} />
              </p>
              <p className="m-0">
                <Txt t={perfil.resumen} idioma={idioma} />
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#proyecto"
                className="inline-flex min-h-12 items-center bg-accion px-5 font-semibold text-fondo hover:bg-accion-hover"
              >
                {t.inicio.explorar}
              </a>
              {!esPendiente(cv) && (
                <a
                  href={cv}
                  className="inline-flex min-h-12 items-center border-2 border-texto px-5 font-semibold text-texto hover:bg-texto hover:text-fondo"
                >
                  {t.inicio.descargarCv}
                </a>
              )}
            </div>
          </div>

          <CorteCapas idioma={idioma} />
        </div>

        {/* Lo que un reclutador busca primero, a la vista y sin abrir el CV. */}
        <dl className="m-0 mt-12 grid border-t-2 border-texto text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-4">
          {[
            [t.inicio.disponibilidad, <Txt key="d" t={perfil.disponibilidad} idioma={idioma} />],
            [t.inicio.stack, perfil.stackPrincipal],
            [t.inicio.formacion, <Txt key="f" t={perfil.formacion} idioma={idioma} />],
            [t.inicio.ubicacion, <Txt key="u" t={perfil.ubicacion} idioma={idioma} />],
          ].map(([nombre, valor]) => (
            <div key={String(nombre)} className="flex flex-col gap-1 border-b border-borde py-4 pr-6">
              <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{nombre}</dt>
              <dd className="m-0">{valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Vista previa del proyecto principal: cifras y puntos fuertes; el detalle vive en su caso de estudio. */}
      <section id="proyecto" className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-6 py-16">
        <div className="flex flex-col gap-3">
          <Etiqueta>{t.proyecto.principal}</Etiqueta>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <h2 className={titulo2}>
              <Txt t={p.nombre} idioma={idioma} />
            </h2>
            <Insignia estado={p.estado} idioma={idioma} />
          </div>
          <p className="max-w-[65ch] text-suave">
            <Txt t={p.resumen} idioma={idioma} />
          </p>
        </div>

        {p.cifras && p.cifras.length > 0 && (
          <div className="flex flex-col gap-3">
            <Etiqueta>{t.proyecto.cifras}</Etiqueta>
            <dl className="m-0 grid grid-cols-2 border-y border-borde sm:grid-cols-3 lg:grid-cols-5">
              {p.cifras.map((c) => (
                <div key={c.valor} className="flex flex-col-reverse gap-1 py-5 pr-4">
                  <dt className="text-[0.9375rem] text-suave">
                    <Txt t={c.etiqueta} idioma={idioma} />
                  </dt>
                  <dd className="m-0 font-mono text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium leading-none text-texto">
                    {c.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {p.destacados && p.destacados.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(17rem,100%),1fr))] gap-4 p-0">
            {p.destacados.map((d) => {
              const c = p.caso?.arquitectura.find((x) => x.id === d.componente);
              return (
                <li key={d.componente}>
                  <Link
                    href={`/${idioma}/proyectos/${p.slug}/#componente-${d.componente}`}
                    className="group flex h-full flex-col gap-3 rounded-2xl border border-borde bg-superficie p-5 hover:border-accion sm:p-6"
                  >
                    {c && (
                      <span className="font-mono text-xs uppercase tracking-[0.08em] text-accion">
                        <Txt t={c.etiqueta} idioma={idioma} />
                      </span>
                    )}
                    <span className="text-texto">
                      <Txt t={d.texto} idioma={idioma} />
                    </span>
                    <span className="mt-auto text-[0.9375rem] font-medium text-suave group-hover:text-accion">
                      {t.proyecto.verComo} →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <Link
          href={`/${idioma}/proyectos/${p.slug}/`}
          className="inline-flex min-h-12 items-center self-start rounded-lg bg-accion px-5 font-semibold text-fondo hover:bg-accion-hover"
        >
          {t.proyecto.verCaso} →
        </Link>
      </section>

      <Habilidades idioma={idioma} />

      {otrosProyectos.length > 0 && (
        <section id="otros" className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-16">
          <Etiqueta>{t.proyecto.otros}</Etiqueta>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),1fr))] gap-4 p-0">
            {otrosProyectos.map((o) => (
              <li key={o.slug} className="flex flex-col gap-3 rounded-2xl border border-borde bg-superficie p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="text-xl font-semibold">
                    <Txt t={o.nombre} idioma={idioma} />
                  </h3>
                  <Insignia estado={o.estado} idioma={idioma} />
                </div>
                <p className="text-suave">
                  <Txt t={o.resumen} idioma={idioma} />
                </p>
                <div className="font-mono text-[0.8125rem] text-tenue">
                  {esPendiente(o.stack) ? <MarcaPendiente nota={o.stack.nota} /> : o.stack.join(" · ")}
                </div>
                <div className="mt-auto flex flex-wrap gap-x-5">
                  {o.caso && (
                    <Link
                      href={`/${idioma}/proyectos/${o.slug}/`}
                      className="inline-flex min-h-11 items-center font-medium text-accion hover:text-accion-hover"
                    >
                      {t.proyecto.verCaso}
                    </Link>
                  )}
                  {o.enlaces?.map((e) => (
                    <a key={e.href} href={e.href} className="inline-flex min-h-11 items-center font-medium text-accion hover:text-accion-hover">
                      <Txt t={e.etiqueta} idioma={idioma} />
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Contacto idioma={idioma} />
    </>
  );
}
