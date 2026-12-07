import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banda } from "@/components/Banda";
import { Contacto } from "@/components/Contacto";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { Etiqueta } from "@/components/Etiqueta";
import { titulo2 } from "@/components/estilos";
import { ExploradorProyecto } from "@/components/ExploradorProyecto";
import { Insignia } from "@/components/Insignia";
import { Nivel } from "@/components/Nivel";
import { MarcaPendiente, Txt, textoPlano } from "@/components/Txt";
import { perfil, proyectosConCaso } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import { datosCaso } from "@/content/datos-estructurados";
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

const enlaceSubrayado =
  "inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-senal";

// El caso baja por niveles, como el resto del sitio: N0 qué es, N1 el problema y mi papel,
// N2 la arquitectura (lo que no se ve), N3 los retos, N4 las pruebas y N5 lo que aprendí.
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
      <DatosEstructurados datos={datosCaso(p, idioma)} />
      {/* N0: qué es, en una pantalla. */}
      <Banda tono="n0" className="flex flex-col gap-6 pb-16 pt-6 sm:pt-8">
        <Link href={`/${idioma}/proyectos/`} className="inline-flex min-h-11 items-center self-start text-[0.9375rem] text-suave hover:text-texto">
          ← {t.volver}
        </Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Etiqueta>{t.caso}</Etiqueta>
          <Insignia estado={p.estado} idioma={idioma} />
        </div>
        <h1 className="m-0 max-w-[18ch] text-[clamp(2.5rem,6.4vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:120%]">
          <Txt t={p.nombre} idioma={idioma} />
        </h1>
        <p className="m-0 max-w-[62ch] text-[1.125rem] leading-relaxed text-suave">
          <Txt t={p.resumen} idioma={idioma} />
        </p>
        {p.enlaces && p.enlaces.length > 0 && (
          <div className="flex flex-wrap gap-4">
            {p.enlaces.map((e, i) => (
              <a
                key={e.href}
                href={e.href}
                className={`inline-flex min-h-12 items-center gap-2 px-6 font-semibold transition-colors ${
                  i === 0 ? "bg-accion text-sobre-accion hover:bg-accion-hover" : "border border-borde-fuerte text-texto hover:border-texto"
                }`}
              >
                <Txt t={e.etiqueta} idioma={idioma} />
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
        <dl className="m-0 mt-4 grid border-t-2 border-texto text-[0.9375rem] md:grid-cols-[1fr_1.4fr_1.2fr]">
          {[
            [t.periodo, <Txt key="p" t={p.periodo} idioma={idioma} />],
            [t.rol, <Txt key="r" t={p.rol} idioma={idioma} />],
            [
              t.stack,
              esPendiente(p.stack) ? (
                <MarcaPendiente key="s" nota={p.stack.nota} />
              ) : (
                <span key="s" className="font-mono text-[0.875rem]">
                  {p.stack.join(" · ")}
                </span>
              ),
            ],
          ].map(([nombre, valor]) => (
            <div key={String(nombre)} className="flex flex-col gap-1 border-b border-borde py-4 md:pr-8">
              <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{nombre}</dt>
              <dd className="m-0">{valor}</dd>
            </div>
          ))}
        </dl>
        {p.video && (
          <figure className="m-0 mt-6 flex flex-col gap-3">
            <video
              controls
              preload="metadata"
              playsInline
              poster={p.video.poster}
              aria-label={textoPlano(p.video.titulo, idioma)}
              className="aspect-video w-full border border-borde-fuerte bg-tinta"
            >
              <source src={p.video.src} />
              {p.video.subtitulos && <track kind="captions" src={p.video.subtitulos} srcLang={idioma} label={idioma} default />}
              {t.videoSinSoporte}
            </video>
            <figcaption className="font-mono text-xs text-tenue">
              {t.video} · <Txt t={p.video.titulo} idioma={idioma} />
            </figcaption>
          </figure>
        )}
      </Banda>

      {/* N1: el problema y lo que me tocó, lado a lado. */}
      <Banda tono="n1" className="grid gap-x-16 gap-y-12 py-20 lg:grid-cols-2">
        <section className="flex flex-col gap-5">
          <Nivel n={1}>{t.problema}</Nivel>
          <p className="m-0 max-w-[52ch] text-[1.1875rem] leading-relaxed text-texto">
            <Txt t={caso.problema} idioma={idioma} />
          </p>
        </section>
        <section className="flex flex-col gap-5">
          <div className="text-[0.8125rem] font-semibold text-suave">{t.responsabilidad}</div>
          <p className="m-0 max-w-[52ch] text-[1.0625rem] leading-relaxed text-suave">
            <Txt t={caso.responsabilidad} idioma={idioma} />
          </p>
        </section>
      </Banda>

      {/* N2: la arquitectura, navegable componente por componente. */}
      <Banda tono="n2" className="flex flex-col gap-8 py-20">
        <div className="flex flex-col gap-4">
          <Nivel n={2}>{t.arquitectura}</Nivel>
          <h2 className={`${titulo2} mt-1`}>{t.arquitecturaTitulo}</h2>
          <p className="m-0 max-w-[58ch] text-[1.0625rem] text-suave">{t.arquitecturaAyuda}</p>
        </div>
        <ExploradorProyecto caso={caso} idioma={idioma} />
      </Banda>

      {/* N3: los retos, numerados. */}
      <Banda tono="n3" className="flex flex-col gap-8 py-20">
        <Nivel n={3}>{t.retos}</Nivel>
        {esPendiente(caso.retos) ? (
          <MarcaPendiente nota={caso.retos.nota} />
        ) : (
          <ol className="m-0 grid list-none border-t-2 border-texto p-0 md:grid-cols-2">
            {caso.retos.map((r, i) => (
              <li key={i} className="flex flex-col gap-3 border-b border-borde py-8 md:pr-10 md:[&:nth-child(even)]:border-l md:[&:nth-child(even)]:pl-10">
                <span className="text-[clamp(2.5rem,4vw,3.25rem)] font-[250] leading-none tracking-[-0.03em] text-enlace [font-stretch:125%]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="m-0 text-[1.375rem] font-bold leading-snug">
                  <Txt t={r.titulo} idioma={idioma} />
                </h2>
                <p className="m-0 max-w-[60ch] text-[0.9375rem] leading-relaxed text-suave">
                  <Txt t={r.detalle} idioma={idioma} />
                </p>
              </li>
            ))}
          </ol>
        )}
      </Banda>

      {/* N4: cómo lo compruebo, con las cifras del repositorio cuando las hay. */}
      <Banda tono="n3" id="pruebas" className="flex scroll-mt-6 flex-col gap-8 py-20">
        <Nivel n={4}>{t.pruebas}</Nivel>
        <p className="m-0 max-w-[68ch] text-[1.0625rem] leading-relaxed text-suave">
          <Txt t={caso.pruebas} idioma={idioma} />
        </p>
        {p.cifras && p.cifras.length > 0 && (
          <dl className="m-0 grid grid-cols-2 border-t-2 border-texto sm:grid-cols-3 lg:grid-cols-5">
            {p.cifras.map((c) => (
              <div key={c.valor} className="flex flex-col-reverse gap-2 border-b border-borde py-6 pr-4 lg:border-b-0">
                <dt className="text-[0.9375rem] text-suave">
                  <Txt t={c.etiqueta} idioma={idioma} />
                </dt>
                <dd className="m-0 text-[clamp(2.5rem,5vw,3.75rem)] font-[250] leading-none tracking-[-0.03em] [font-stretch:125%]">
                  {c.valor}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Banda>

      {/* N5: lo que aprendí. */}
      <Banda tono="n3" className="flex flex-col gap-8 py-20">
        <Nivel n={5}>{t.aprendizajes}</Nivel>
        {esPendiente(caso.aprendizajes) ? (
          <MarcaPendiente nota={caso.aprendizajes.nota} />
        ) : (
          <ul className="m-0 list-none border-t-2 border-texto p-0">
            {caso.aprendizajes.map((a, i) => (
              <li key={i} className="flex gap-4 border-b border-borde py-5 text-[1.0625rem] leading-relaxed">
                <span aria-hidden="true" className="text-senal">
                  —
                </span>
                <span className="max-w-[70ch]">
                  <Txt t={a} idioma={idioma} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </Banda>

      {siguiente !== p && (
        <Banda tono="n3" className="pb-4">
          <nav aria-label={t.siguiente}>
            <Link
              href={`/${idioma}/proyectos/${siguiente.slug}/`}
              className="group flex flex-col gap-3 border-y-2 border-texto py-8"
            >
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-tenue">{t.siguiente}</span>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-[clamp(1.75rem,3.6vw,2.5rem)] font-extrabold leading-tight tracking-[-0.03em] [font-stretch:115%]">
                  <Txt t={siguiente.nombre} idioma={idioma} />
                </span>
                <Insignia estado={siguiente.estado} idioma={idioma} />
              </span>
              <span className="max-w-[65ch] text-suave">
                <Txt t={siguiente.resumen} idioma={idioma} />
              </span>
              <span className={`${enlaceSubrayado} self-start`}>{t.verCaso} →</span>
            </Link>
          </nav>
        </Banda>
      )}

      <Banda tono="n3" className="pb-20">
        <Contacto idioma={idioma} />
      </Banda>
    </article>
  );
}
