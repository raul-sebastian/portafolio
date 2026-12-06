import type { Metadata } from "next";
import Link from "next/link";
import { Banda } from "@/components/Banda";
import { Contacto } from "@/components/Contacto";
import { Etiqueta } from "@/components/Etiqueta";
import { titulo2 } from "@/components/estilos";
import { Habilidades } from "@/components/Habilidades";
import { Insignia } from "@/components/Insignia";
import { Nivel } from "@/components/Nivel";
import { MarcaPendiente, Txt, textoPlano } from "@/components/Txt";
import { otrosProyectos, perfil, proyectoDestacado } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import { esPendiente } from "@/content/pendiente";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).contratacion;
  const descripcion = `${textoPlano(perfil.busco, idioma)}. ${t.descripcion}`;
  const url = `/${idioma}/contratacion/`;
  return {
    title: t.titulo,
    description: descripcion,
    alternates: { canonical: url },
    openGraph: { type: "website", title: `${t.titulo} · ${perfil.nombre}`, description: descripcion, url, images: [imagenCompartir] },
  };
}

// Página para reclutadores. Baja desde la portada (N0) por niveles: qué busco,
// N1 los proyectos, N2 las pruebas, N3 las herramientas y N4, al fondo, el contacto.
export default async function Contratacion({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma);
  const p = proyectoDestacado;
  const { cv } = perfil.contacto;
  const casoPrincipal = `/${idioma}/proyectos/${p.slug}/`;

  return (
    <>
      {/* Lo que un reclutador busca primero, a la vista y sin abrir el CV. */}
      <Banda tono="superficie" className="flex flex-col gap-6 pb-16 pt-10 sm:pt-14">
        <Etiqueta>
          {t.contratacion.titulo} · {t.contratacion.busco}
        </Etiqueta>
        <h1 className={`${titulo2} max-w-[22ch]`}>
          <Txt t={perfil.busco} idioma={idioma} />
        </h1>
        <p className="m-0 max-w-[58ch] text-[1.125rem] leading-relaxed text-suave">{t.contratacion.ayuda}</p>
        {!esPendiente(cv) && (
          <a
            href={cv}
            className="inline-flex min-h-12 items-center self-start bg-accion px-5 font-semibold text-fondo hover:bg-accion-hover"
          >
            {t.inicio.descargarCv}
          </a>
        )}
        <dl className="m-0 mt-4 grid border-t-2 border-texto text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-4">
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
      </Banda>

      {/* N1: el proyecto principal en vista previa y los demás proyectos. */}
      <Banda tono="tierra" id="proyecto" className="flex flex-col gap-8 py-20">
        <Nivel n={1}>{t.niveles.proyectos}</Nivel>
        <div className="flex flex-col gap-4">
          <Etiqueta>{t.proyecto.principal}</Etiqueta>
          <h2 className={titulo2}>
            <Txt t={p.nombre} idioma={idioma} />
          </h2>
          <div>
            <Insignia estado={p.estado} idioma={idioma} />
          </div>
          <p className="m-0 max-w-[62ch] text-[1.0625rem] text-suave">
            <Txt t={p.resumen} idioma={idioma} />
          </p>
        </div>

        {p.destacados && p.destacados.length > 0 && (
          <ul className="m-0 grid list-none border-t-2 border-texto p-0 md:grid-cols-3">
            {p.destacados.map((d) => {
              const c = p.caso?.arquitectura.find((x) => x.id === d.componente);
              return (
                <li key={d.componente} className="border-b border-borde md:border-b-0 md:[&+&]:border-l">
                  <Link
                    href={`${casoPrincipal}#componente-${d.componente}`}
                    className="group flex h-full flex-col gap-3 py-6 md:px-6 md:first:pl-0"
                  >
                    {c && (
                      <span className="font-mono text-xs uppercase tracking-[0.08em] text-tenue">
                        <Txt t={c.etiqueta} idioma={idioma} />
                      </span>
                    )}
                    <span className="text-[1.0625rem] text-texto">
                      <Txt t={d.texto} idioma={idioma} />
                    </span>
                    <span className="mt-auto text-[0.9375rem] font-semibold underline decoration-2 underline-offset-[6px] group-hover:decoration-senal">
                      {t.proyecto.verComo} →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <Link
          href={casoPrincipal}
          className="inline-flex min-h-12 items-center self-start bg-accion px-5 font-semibold text-fondo hover:bg-accion-hover"
        >
          {t.proyecto.verCaso} →
        </Link>

        {otrosProyectos.length > 0 && (
          <div id="otros" className="flex scroll-mt-6 flex-col gap-5 pt-10">
            <Etiqueta>{t.proyecto.otros}</Etiqueta>
            <ul className="m-0 grid list-none border-t-2 border-texto p-0 md:grid-cols-2">
              {otrosProyectos.map((o) => (
                <li key={o.slug} className="flex flex-col gap-3 border-b border-borde py-6 md:border-b-0 md:px-6 md:first:pl-0 md:[&+&]:border-l">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="m-0 text-2xl font-extrabold tracking-[-0.02em] [font-stretch:115%]">
                      <Txt t={o.nombre} idioma={idioma} />
                    </h3>
                    <Insignia estado={o.estado} idioma={idioma} />
                  </div>
                  <p className="m-0 text-suave">
                    <Txt t={o.resumen} idioma={idioma} />
                  </p>
                  <div className="font-mono text-[0.8125rem] text-tenue">
                    {esPendiente(o.stack) ? <MarcaPendiente nota={o.stack.nota} /> : o.stack.join(" · ")}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-x-5">
                    {o.caso && (
                      <Link
                        href={`/${idioma}/proyectos/${o.slug}/`}
                        className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-senal"
                      >
                        {t.proyecto.verCaso}
                      </Link>
                    )}
                    {o.enlaces?.map((e) => (
                      <a
                        key={e.href}
                        href={e.href}
                        className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-senal"
                      >
                        <Txt t={e.etiqueta} idioma={idioma} />
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Banda>

      {/* N2: las cifras del repositorio, en grande; el detalle está en «Cómo lo compruebo» del caso. */}
      {p.cifras && p.cifras.length > 0 && (
        <Banda tono="oscuro" id="pruebas" className="flex flex-col gap-8 py-20">
          <Nivel n={2}>{t.niveles.pruebas}</Nivel>
          <div className="flex flex-col gap-4">
            <h2 className={titulo2}>{t.inicio.pruebasTitulo}</h2>
            <p className="m-0 max-w-[62ch] text-[1.0625rem] text-suave">
              {t.proyecto.cifras}: <Txt t={p.nombreCorto ?? p.nombre} idioma={idioma} />.
            </p>
          </div>
          <dl className="m-0 grid grid-cols-2 border-t-2 border-texto sm:grid-cols-3 lg:grid-cols-5">
            {p.cifras.map((c) => (
              <div key={c.valor} className="flex flex-col-reverse gap-2 border-b border-borde py-6 pr-4 lg:border-b-0">
                <dt className="text-[0.9375rem] text-suave">
                  <Txt t={c.etiqueta} idioma={idioma} />
                </dt>
                <dd className="m-0 text-[clamp(3rem,6vw,4.5rem)] font-[250] leading-none tracking-[-0.03em] [font-stretch:125%]">
                  {c.valor}
                </dd>
              </div>
            ))}
          </dl>
          <Link
            href={`${casoPrincipal}#pruebas`}
            className="inline-flex min-h-11 items-center self-start font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-senal"
          >
            {t.inicio.pruebasVer} →
          </Link>
        </Banda>
      )}

      {/* N3 y N4: las herramientas y, al fondo, el contacto. */}
      <Banda tono="profundo" className="pt-20">
        <Habilidades idioma={idioma} nivel={3} />
      </Banda>
      <Banda tono="profundo" className="pb-20">
        <Contacto idioma={idioma} nivel={4} />
      </Banda>
    </>
  );
}
