import type { Metadata } from "next";
import Link from "next/link";
import { Banda } from "@/components/Banda";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { Etiqueta } from "@/components/Etiqueta";
import { titulo2 } from "@/components/estilos";
import { Nivel } from "@/components/Nivel";
import { Txt, textoPlano } from "@/components/Txt";
import { perfil, proyectos, servicios } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import { datosServicios } from "@/content/datos-estructurados";
import { esPendiente } from "@/content/pendiente";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).servicios;
  const url = `/${idioma}/servicios/`;
  return {
    title: t.titulo,
    description: t.descripcion,
    alternates: { canonical: url },
    openGraph: { type: "website", title: `${t.titulo} · ${perfil.nombre}`, description: t.descripcion, url, images: [imagenCompartir] },
  };
}

const boton = "inline-flex min-h-12 items-center gap-2 px-6 font-semibold transition-colors";
const enlaceSubrayado =
  "inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-senal";

// Página para quien quiere un proyecto (freelance). Baja por niveles: N0 qué hago,
// N1 qué construyo y desde cuánto, N2 cómo trabajo, N3 el mantenimiento, N4 las dudas y N5 el contacto.
// Todo el texto comercial (precios, condiciones, preguntas) vive en src/content/servicios.ts.
export default async function PaginaServicios({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).servicios;
  const s = servicios;
  const { correo } = perfil.contacto;
  const precio = (n: number) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);

  // El correo llega con las preguntas de la guía ya escritas, para que el cliente solo responda.
  const nombrePila = perfil.nombre.split(" ")[0];
  const cuerpo = `${t.saludo}, ${nombrePila}:\n\n${s.contacto.guia.map((g) => `${textoPlano(g, idioma)}:\n`).join("\n")}`;
  const mailto = esPendiente(correo)
    ? undefined
    : `mailto:${correo}?subject=${encodeURIComponent(t.asunto)}&body=${encodeURIComponent(cuerpo)}`;

  return (
    <>
      <DatosEstructurados datos={datosServicios(idioma)} />
      {/* N0: qué hago y la primera puerta. */}
      <Banda tono="n0" className="flex flex-col gap-6 pb-16 pt-10 sm:pt-14">
        <Etiqueta>{t.eyebrow}</Etiqueta>
        <h1 className="m-0 max-w-[16ch] text-[clamp(2.5rem,6.4vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:120%]">
          <Txt t={s.titulo} idioma={idioma} />
        </h1>
        <p className="m-0 max-w-[58ch] text-[1.125rem] leading-relaxed text-suave">
          <Txt t={s.bajada} idioma={idioma} />
        </p>
        <div className="flex flex-wrap gap-4 pt-1">
          {mailto && (
            <a href={mailto} className={`${boton} bg-accion text-sobre-accion hover:bg-accion-hover`}>
              {t.cta}
              <span aria-hidden="true">→</span>
            </a>
          )}
          <a href="#construyo" className={`${boton} border border-borde-fuerte text-texto hover:border-texto`}>
            {t.ver}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <dl className="m-0 mt-4 grid border-t-2 border-texto text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-4">
          {s.resumen.map((r, i) => (
            <div key={i} className="flex flex-col gap-1 border-b border-borde py-4 pr-6">
              <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">
                <Txt t={r.etiqueta} idioma={idioma} />
              </dt>
              <dd className="m-0">
                <Txt t={r.valor} idioma={idioma} />
              </dd>
            </div>
          ))}
        </dl>
      </Banda>

      {/* N1: las tres líneas, cada una con para quién es, ejemplos y desde cuánto. */}
      <Banda tono="n1" id="construyo" className="flex scroll-mt-6 flex-col gap-8 py-20">
        <Nivel n={1}>{t.construyo}</Nivel>
        <ul className="m-0 grid list-none border-t-2 border-texto p-0 lg:grid-cols-3">
          {s.lineas.map((l, i) => {
            const prueba = l.prueba ? proyectos.find((p) => p.slug === l.prueba) : undefined;
            return (
              <li
                key={l.id}
                id={`servicio-${l.id}`}
                className="flex flex-col gap-4 border-b border-borde py-8 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:[&+&]:border-l"
              >
                <span className="font-mono text-xs text-tenue">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="m-0 text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] [font-stretch:115%]">
                  <Txt t={l.nombre} idioma={idioma} />
                </h2>
                <p className="m-0 text-[1.0625rem] text-texto">
                  <Txt t={l.frase} idioma={idioma} />
                </p>
                <p className="m-0 text-[0.9375rem] text-suave">
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{t.para} · </span>
                  <Txt t={l.para} idioma={idioma} />
                </p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label={t.ejemplos}>
                  {l.ejemplos.map((e, j) => (
                    <li key={j} className="border border-borde-fuerte px-2.5 py-1 font-mono text-xs text-suave">
                      <Txt t={e} idioma={idioma} />
                    </li>
                  ))}
                </ul>
                {prueba?.caso && (
                  <Link href={`/${idioma}/proyectos/${prueba.slug}/`} className={`${enlaceSubrayado} self-start text-[0.9375rem]`}>
                    {t.prueba}: <Txt t={prueba.nombreCorto ?? prueba.nombre} idioma={idioma} /> →
                  </Link>
                )}
                <p className="m-0 mt-auto flex items-baseline gap-2 pt-4">
                  <span className="text-[0.9375rem] text-suave">{t.desde}</span>
                  <span className="text-[clamp(2rem,3.4vw,2.5rem)] font-extrabold leading-none tracking-[-0.03em] [font-stretch:120%]">
                    {precio(l.desde)}
                  </span>
                </p>
              </li>
            );
          })}
        </ul>
        <p className="m-0 max-w-[70ch] text-[0.9375rem] text-tenue">
          <Txt t={s.notaPrecios} idioma={idioma} />
        </p>

        {/* Promoción de lanzamiento: discreta, con sus condiciones a la vista. */}
        <aside className="grid gap-x-8 gap-y-3 border border-borde-fuerte p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
          <p className="m-0 text-[2.75rem] font-extrabold leading-none tracking-[-0.03em] text-senal [font-stretch:120%]">
            −{s.fundadores.descuento} %
          </p>
          <div className="flex flex-col gap-1.5">
            <h2 className="m-0 text-[1.125rem] font-bold">{t.fundadores}</h2>
            <p className="m-0 text-[0.9375rem] text-suave">
              <Txt t={s.fundadores.detalle} idioma={idioma} />
            </p>
            <p className="m-0 text-[0.8125rem] text-tenue">
              <Txt t={s.fundadores.condiciones} idioma={idioma} />
            </p>
          </div>
        </aside>
      </Banda>

      {/* N2: el proceso, igual para todos los proyectos. */}
      <Banda tono="n2" className="flex flex-col gap-8 py-20">
        <Nivel n={2}>{t.proceso}</Nivel>
        <ol className="m-0 grid list-none border-t-2 border-texto p-0 sm:grid-cols-2 lg:grid-cols-4">
          {s.proceso.map((paso, i) => (
            <li key={i} className="flex flex-col gap-3 border-b border-borde py-6 sm:pr-6 lg:border-b-0">
              <span className="text-[clamp(2.5rem,4vw,3.25rem)] font-[250] leading-none tracking-[-0.03em] text-enlace [font-stretch:125%]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="m-0 text-[1.25rem] font-bold">
                <Txt t={paso.titulo} idioma={idioma} />
              </h2>
              <p className="m-0 text-[0.9375rem] text-suave">
                <Txt t={paso.detalle} idioma={idioma} />
              </p>
            </li>
          ))}
        </ol>
      </Banda>

      {/* N3: el mantenimiento, aparte del proyecto. */}
      <Banda tono="n3" className="grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <Nivel n={3}>{t.continuidad}</Nivel>
          <h2 className={`${titulo2} mt-1`}>
            <Txt t={s.mantenimiento.titulo} idioma={idioma} />
          </h2>
          <p className="m-0 max-w-[52ch] text-[1.0625rem] text-suave">
            <Txt t={s.mantenimiento.detalle} idioma={idioma} />
          </p>
          <p className="m-0 max-w-[52ch] text-[1.0625rem] text-suave">
            <Txt t={s.mantenimiento.modalidades} idioma={idioma} />
          </p>
        </div>
        <div className="flex flex-col gap-4 self-end">
          <p className="m-0 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[0.9375rem] text-suave">
              {t.mantenimiento} · {t.desde}
            </span>
            <span className="text-[clamp(2rem,3.4vw,2.5rem)] font-extrabold leading-none tracking-[-0.03em] [font-stretch:120%]">
              {precio(s.mantenimiento.desde)}
            </span>
            <span className="text-[0.9375rem] text-suave">{t.alMes}</span>
          </p>
          <ul className="m-0 list-none border-t-2 border-texto p-0">
            {s.mantenimiento.incluye.map((x, i) => (
              <li key={i} className="flex gap-3 border-b border-borde py-3 text-[0.9375rem]">
                <span aria-hidden="true" className="text-senal">
                  —
                </span>
                <Txt t={x} idioma={idioma} />
              </li>
            ))}
          </ul>
        </div>
      </Banda>

      {/* N4: las dudas de siempre, abiertas una por una. */}
      <Banda tono="n3" className="grid gap-x-16 gap-y-8 pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col gap-4">
          <Nivel n={4}>{t.preguntas}</Nivel>
          <h2 className={`${titulo2} mt-1`}>{t.preguntasTitulo}</h2>
          <p className="m-0 max-w-[36ch] text-[1.0625rem] text-suave">{t.preguntasAyuda}</p>
        </div>
        <div className="border-t-2 border-texto">
          {s.preguntas.map((q, i) => (
            <details key={i} className="group border-b border-borde">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1.0625rem] font-semibold [&::-webkit-details-marker]:hidden">
                <Txt t={q.pregunta} idioma={idioma} />
                <span aria-hidden="true" className="font-mono text-xl text-enlace transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="m-0 max-w-[62ch] pb-5 text-[0.9375rem] text-suave">
                <Txt t={q.respuesta} idioma={idioma} />
              </p>
            </details>
          ))}
        </div>
      </Banda>

      {/* N5: el contacto, con lo que conviene contar en el primer correo. */}
      <Banda tono="n3" className="grid gap-x-16 gap-y-8 pb-20 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="flex flex-col gap-4">
          <Nivel n={5}>{t.hablemos}</Nivel>
          <h2 className={`${titulo2} mt-1`}>
            <Txt t={s.contacto.titulo} idioma={idioma} />
          </h2>
          <p className="m-0 max-w-[44ch] text-[1.0625rem] text-suave">
            <Txt t={s.contacto.detalle} idioma={idioma} />
          </p>
        </div>
        <div className="flex flex-col gap-6 self-end">
          <ol className="m-0 list-none border-t-2 border-texto p-0">
            {s.contacto.guia.map((g, i) => (
              <li key={i} className="flex gap-4 border-b border-borde py-3 text-[0.9375rem]">
                <span className="font-mono text-xs leading-6 text-tenue">{String(i + 1).padStart(2, "0")}</span>
                <Txt t={g} idioma={idioma} />
              </li>
            ))}
          </ol>
          {mailto && !esPendiente(correo) && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={mailto} className={`${boton} bg-accion text-sobre-accion hover:bg-accion-hover`}>
                {t.escribir}
                <span aria-hidden="true">→</span>
              </a>
              <span className="font-mono text-[0.9375rem] text-suave">{correo}</span>
            </div>
          )}
        </div>
      </Banda>
    </>
  );
}
