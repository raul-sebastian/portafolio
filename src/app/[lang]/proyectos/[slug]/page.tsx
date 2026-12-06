import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Banda } from "@/components/Banda";
import { Contacto } from "@/components/Contacto";
import { ExploradorProyecto } from "@/components/ExploradorProyecto";
import { Insignia } from "@/components/Insignia";
import { MarcaPendiente, Txt, textoPlano } from "@/components/Txt";
import { perfil, proyectosConCaso } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import { esPendiente } from "@/content/pendiente";
import type { Idioma } from "@/i18n/config";
import { idiomasPublicados } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string; slug: string }>;

// Una página por cada proyecto con caso de estudio, en cada idioma publicado.
export const dynamicParams = false;
export function generateStaticParams() {
  return idiomasPublicados.flatMap((lang) => proyectosConCaso.map((p) => ({ lang, slug: p.slug })));
}

function buscar(slug: string) {
  return proyectosConCaso.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = buscar(slug);
  if (!p) return {};
  const idioma = lang as Idioma;
  const titulo = textoPlano(p.nombre, idioma);
  const descripcion = textoPlano(p.resumen, idioma);
  const url = `/${idioma}/proyectos/${p.slug}/`;
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: url },
    // Al compartir el enlace de un caso, la vista previa muestra ese caso.
    openGraph: { type: "article", title: `${titulo} · ${perfil.nombre}`, description: descripcion, url, images: [imagenCompartir] },
  };
}

function Bloque({ titulo, id, children }: { titulo: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="grid gap-x-12 gap-y-3 border-t border-borde py-10 md:grid-cols-[14rem_minmax(0,1fr)]">
      <h2 className="text-xl font-semibold">{titulo}</h2>
      <div className="flex max-w-[65ch] flex-col gap-4 text-suave">{children}</div>
    </section>
  );
}

export default async function CasoDeEstudio({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const idioma = lang as Idioma;
  const p = buscar(slug);
  if (!p?.caso) notFound();
  const caso = p.caso;
  const t = ui(idioma).proyecto;
  // El siguiente caso de estudio de la lista; al llegar al último vuelve al primero.
  const siguiente = proyectosConCaso[(proyectosConCaso.indexOf(p) + 1) % proyectosConCaso.length];

  return (
    <article>
      <header className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pb-12 pt-10">
        <Link href={`/${idioma}/proyectos/`} className="inline-flex min-h-11 items-center self-start text-[0.9375rem] text-suave hover:text-texto">
          ← {t.volver}
        </Link>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <h1 className="m-0 text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
              <Txt t={p.nombre} idioma={idioma} />
            </h1>
            <Insignia estado={p.estado} idioma={idioma} />
          </div>
          <p className="max-w-[65ch] text-[1.0625rem] text-suave">
            <Txt t={p.resumen} idioma={idioma} />
          </p>
        </div>
        <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-x-8 gap-y-4 border-t border-borde pt-5 text-[0.9375rem]">
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{t.periodo}</dt>
            <dd className="m-0">
              <Txt t={p.periodo} idioma={idioma} />
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{t.rol}</dt>
            <dd className="m-0">
              <Txt t={p.rol} idioma={idioma} />
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{t.stack}</dt>
            <dd className="m-0 font-mono text-[0.875rem]">
              {esPendiente(p.stack) ? <MarcaPendiente nota={p.stack.nota} /> : p.stack.join(" · ")}
            </dd>
          </div>
        </dl>
        {p.enlaces && p.enlaces.length > 0 && (
          <div className="flex flex-wrap gap-x-6">
            {p.enlaces.map((e) => (
              <a key={e.href} href={e.href} className="inline-flex min-h-11 items-center font-medium text-enlace hover:text-enlace-hover">
                <Txt t={e.etiqueta} idioma={idioma} />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="mx-auto w-full max-w-6xl px-6">
        <Bloque titulo={t.problema}>
          <p>
            <Txt t={caso.problema} idioma={idioma} />
          </p>
        </Bloque>
        <Bloque titulo={t.responsabilidad}>
          <p>
            <Txt t={caso.responsabilidad} idioma={idioma} />
          </p>
        </Bloque>

        <section className="border-t border-borde py-10">
          <ExploradorProyecto caso={caso} idioma={idioma} />
        </section>

        <Bloque titulo={t.retos}>
          {esPendiente(caso.retos) ? (
            <MarcaPendiente nota={caso.retos.nota} />
          ) : (
            caso.retos.map((r, i) => (
              <div key={i} className="flex flex-col gap-1">
                <h3 className="font-semibold text-texto">
                  <Txt t={r.titulo} idioma={idioma} />
                </h3>
                <p>
                  <Txt t={r.detalle} idioma={idioma} />
                </p>
              </div>
            ))
          )}
        </Bloque>
        <Bloque titulo={t.pruebas} id="pruebas">
          <p>
            <Txt t={caso.pruebas} idioma={idioma} />
          </p>
        </Bloque>
        <Bloque titulo={t.aprendizajes}>
          {esPendiente(caso.aprendizajes) ? (
            <MarcaPendiente nota={caso.aprendizajes.nota} />
          ) : (
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 marker:text-enlace">
              {caso.aprendizajes.map((a, i) => (
                <li key={i}>
                  <Txt t={a} idioma={idioma} />
                </li>
              ))}
            </ul>
          )}
        </Bloque>
      </div>

      {siguiente !== p && (
        <nav aria-label={t.siguiente} className="mx-auto w-full max-w-6xl px-6 pt-6">
          <Link
            href={`/${idioma}/proyectos/${siguiente.slug}/`}
            className="group flex flex-col gap-3 rounded-2xl border border-borde bg-superficie p-6 hover:border-enlace sm:p-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-tenue">{t.siguiente}</span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[clamp(1.375rem,2.8vw,1.75rem)] font-semibold leading-tight text-texto">
                <Txt t={siguiente.nombre} idioma={idioma} />
              </span>
              <Insignia estado={siguiente.estado} idioma={idioma} />
            </span>
            <span className="max-w-[65ch] text-suave">
              <Txt t={siguiente.resumen} idioma={idioma} />
            </span>
            <span className="font-medium text-enlace group-hover:text-enlace-hover">
              {t.verCaso} →
            </span>
          </Link>
        </nav>
      )}

      <Banda tono="n3" className="mt-16 pb-20">
        <Contacto idioma={idioma} />
      </Banda>
    </article>
  );
}
