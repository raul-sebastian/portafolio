import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Banda } from "@/components/Banda";
import { titulo2 } from "@/components/estilos";
import { Nivel } from "@/components/Nivel";
import { Txt, textoPlano } from "@/components/Txt";
import { perfil, sobreMi } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).sobreMi;
  const url = `/${idioma}/sobre-mi/`;
  return {
    title: t.titulo,
    description: t.descripcion,
    alternates: { canonical: url },
    openGraph: { type: "profile", title: `${t.titulo} · ${perfil.nombre}`, description: t.descripcion, url, images: [imagenCompartir] },
  };
}

const boton = "inline-flex min-h-12 items-center gap-2 px-6 font-semibold transition-colors";

// Mi historia en primera persona (N0), la ruta que sigo (N1) y una invitación a hablar.
// El texto vive en src/content/sobre-mi.ts.
export default async function PaginaSobreMi({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).sobreMi;
  const s = sobreMi;
  const marca = { hecho: t.hecho, ahora: t.ahora, despues: t.despues };

  return (
    <>
      {/* N0: la historia, con el personaje al lado. */}
      <Banda tono="n0" className="grid gap-x-16 gap-y-10 pb-20 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          <p className="m-0 font-mono text-[0.8125rem] uppercase tracking-[0.14em] text-senal">
            <Txt t={s.saludo} idioma={idioma} />
          </p>
          <h1 className="m-0 max-w-[18ch] text-[clamp(2.25rem,5.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em] [font-stretch:120%]">
            <Txt t={s.titulo} idioma={idioma} />
          </h1>
          <div className="flex max-w-[64ch] flex-col gap-5 text-[1.0625rem] leading-relaxed text-suave">
            {s.parrafos.map((p, i) => (
              <p key={i} className="m-0">
                <Txt t={p} idioma={idioma} />
              </p>
            ))}
          </div>
          <p className="m-0 font-mono text-[0.9375rem] text-tenue">— {perfil.nombre}</p>
        </div>
        {/* El fondo de la imagen se funde con la página: sin caja ni bordes. */}
        <div className="relative order-first mx-auto w-[min(16rem,60%)] lg:order-none lg:sticky lg:top-10 lg:w-full lg:self-start">
          <div
            aria-hidden="true"
            className="absolute inset-[10%_-10%_0] bg-[radial-gradient(closest-side,rgb(37_79_181/0.35),transparent)]"
          />
          <Image
            src={s.imagen.src}
            alt={textoPlano(s.imagen.alt, idioma)}
            width={s.imagen.ancho}
            height={s.imagen.alto}
            priority
            className="relative h-auto w-full [mask-image:radial-gradient(ellipse_62%_58%_at_50%_48%,#000_62%,transparent_100%)]"
          />
        </div>
      </Banda>

      {/* N1: la ruta, de lo que ya hice a lo que sigue. */}
      <Banda tono="n1" className="flex flex-col gap-8 py-20">
        <div className="flex flex-col gap-4">
          <Nivel n={1}>{t.ruta}</Nivel>
          <h2 className={`${titulo2} mt-1`}>{t.rutaTitulo}</h2>
        </div>
        <ol className="m-0 grid list-none border-t-2 border-texto p-0 sm:grid-cols-2 lg:grid-cols-5">
          {s.ruta.map((e, i) => (
            <li
              key={i}
              aria-current={e.estado === "ahora" ? "step" : undefined}
              className={`flex flex-col gap-3 border-b border-borde py-6 pr-4 lg:border-b-0 lg:[&+&]:border-l lg:[&+&]:pl-5 ${
                e.estado === "despues" ? "text-suave" : "text-texto"
              }`}
            >
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em]">
                <span
                  aria-hidden="true"
                  className={`size-2.5 ${
                    e.estado === "ahora"
                      ? "bg-senal shadow-[0_0_10px_var(--color-senal)]"
                      : e.estado === "hecho"
                        ? "bg-enlace"
                        : "border border-borde-fuerte"
                  }`}
                />
                <span className={e.estado === "ahora" ? "text-senal" : "text-tenue"}>
                  {String(i + 1).padStart(2, "0")} · {marca[e.estado]}
                </span>
              </span>
              <span className="text-[1.25rem] font-bold leading-snug">
                <Txt t={e.nombre} idioma={idioma} />
              </span>
            </li>
          ))}
        </ol>
      </Banda>

      {/* Cierre: a dónde ir si conectamos. */}
      <Banda tono="n3" className="flex flex-col gap-6 py-20">
        <p className="m-0 max-w-[30ch] text-[clamp(1.5rem,3vw,2rem)] font-bold leading-snug tracking-[-0.02em]">
          <Txt t={s.cierre} idioma={idioma} />
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href={`/${idioma}/contratacion/`} className={`${boton} bg-accion text-sobre-accion hover:bg-accion-hover`}>
            {t.verContratacion}
            <span aria-hidden="true">→</span>
          </Link>
          <Link href={`/${idioma}/contacto/`} className={`${boton} border border-borde-fuerte text-texto hover:border-texto`}>
            {t.escribirme}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Banda>
    </>
  );
}
