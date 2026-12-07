import Image from "next/image";
import Link from "next/link";
import { Banda } from "@/components/Banda";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { Etiqueta } from "@/components/Etiqueta";
import { titulo2 } from "@/components/estilos";
import { Nivel } from "@/components/Nivel";
import { Txt, textoPlano } from "@/components/Txt";
import { perfil, tienda } from "@/content";
import { datosProducto } from "@/content/datos-estructurados";
import { esPendiente } from "@/content/pendiente";
import type { Producto } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { BotonComprar } from "./BotonComprar";
import { Precio } from "./Precio";

/** «Al comprar aceptas los Términos de venta y el Aviso de privacidad.» */
export function AceptasTerminos({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const enlace = "underline underline-offset-4 hover:text-texto";
  return (
    <>
      {t.tienda.aceptas}{" "}
      <Link href={`/${idioma}/terminos/`} className={enlace}>
        {t.pie.terminos}
      </Link>{" "}
      {t.tienda.y}{" "}
      <Link href={`/${idioma}/privacidad/`} className={enlace}>
        {t.pie.privacidad}
      </Link>
      .
    </>
  );
}

function Lista({ elementos, idioma }: { elementos: Producto["incluye"]; idioma: Idioma }) {
  return (
    <ul className="m-0 list-none border-t-2 border-texto p-0">
      {elementos.map((x, i) => (
        <li key={i} className="flex gap-3 border-b border-borde py-3 text-[0.9375rem]">
          <span aria-hidden="true" className="text-senal">
            —
          </span>
          <span>
            <Txt t={x} idioma={idioma} />
          </span>
        </li>
      ))}
    </ul>
  );
}

// Página de un producto, por niveles: N0 qué es y cuánto cuesta, N1 qué incluye,
// N2 para quién es, N3 las dudas (garantía y licencia incluidas) y el cierre con el botón de compra.
export function PaginaProducto({ p, idioma }: { p: Producto; idioma: Idioma }) {
  const t = ui(idioma).tienda;
  const { correo } = perfil.contacto;
  const nombre = textoPlano(p.nombre, idioma);
  const mailto = esPendiente(correo) ? undefined : `mailto:${correo}?subject=${encodeURIComponent(nombre)}`;

  return (
    <article>
      <DatosEstructurados datos={datosProducto(p, idioma)} />
      {p.estado === "borrador" && (
        <p className="m-0 border-b border-dashed border-aviso-borde bg-aviso-fondo px-6 py-3 text-center font-mono text-[0.8125rem] text-aviso">
          {t.borrador}
        </p>
      )}

      {/* N0: qué es, cuánto cuesta y el botón. */}
      <Banda tono="n0" className="grid gap-x-16 gap-y-10 pb-16 pt-6 sm:pt-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <Link href={`/${idioma}/tienda/`} className="inline-flex min-h-11 items-center self-start text-[0.9375rem] text-suave hover:text-texto">
            ← {t.volver}
          </Link>
          <Etiqueta>{t.producto}</Etiqueta>
          <h1 className="m-0 max-w-[16ch] text-[clamp(2.5rem,6.4vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:120%]">
            <Txt t={p.nombre} idioma={idioma} />
          </h1>
          <p className="m-0 max-w-[52ch] text-[1.1875rem] leading-relaxed">
            <Txt t={p.frase} idioma={idioma} />
          </p>
          {p.descripcion.map((d, i) => (
            <p key={i} className="m-0 max-w-[60ch] text-[1.0625rem] text-suave">
              <Txt t={d} idioma={idioma} />
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-6 self-end">
          {p.imagen && (
            <Image
              src={p.imagen.src}
              alt={textoPlano(p.imagen.alt, idioma)}
              width={p.imagen.ancho}
              height={p.imagen.alto}
              className="h-auto w-full border border-borde-fuerte"
            />
          )}
          <div className="flex flex-col gap-5 border-t-2 border-texto pt-6">
            <Precio p={p} idioma={idioma} grande />
            <BotonComprar p={p} idioma={idioma} />
            <p className="m-0 text-[0.875rem] text-tenue">
              <Txt t={tienda.notaPrecio} idioma={idioma} /> <AceptasTerminos idioma={idioma} />
            </p>
          </div>
          <dl className="m-0 border-t border-borde text-[0.9375rem]">
            {(
              [
                [t.formato, <Txt key="f" t={p.formato} idioma={idioma} />],
                [t.requisitos, <Txt key="r" t={p.requisitos} idioma={idioma} />],
                [t.garantia, `${p.reembolso.dias} ${t.dias}`],
              ] as const
            ).map(([nombreFila, valor]) => (
              <div key={nombreFila} className="flex flex-col gap-1 border-b border-borde py-3 sm:flex-row sm:gap-x-6">
                <dt className="w-28 shrink-0 font-mono text-xs uppercase leading-6 tracking-[0.06em] text-tenue">{nombreFila}</dt>
                <dd className="m-0">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Banda>

      {p.video && (
        <Banda tono="n0" className="pb-16">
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
          </video>
        </Banda>
      )}

      {/* N1: qué incluye. */}
      <Banda tono="n1" className="grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col gap-4">
          <Nivel n={1}>{t.queIncluye}</Nivel>
          <h2 className={`${titulo2} mt-1`}>{t.incluyeTitulo}</h2>
        </div>
        <Lista elementos={p.incluye} idioma={idioma} />
      </Banda>

      {/* N2: para quién es, y el aviso a la vista. */}
      <Banda tono="n2" className="grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col gap-4">
          <Nivel n={2}>{t.paraQuien}</Nivel>
          {p.aviso && (
            <p className="m-0 max-w-[40ch] border-l-2 border-senal pl-4 text-[0.9375rem] text-suave">
              <Txt t={p.aviso} idioma={idioma} />
            </p>
          )}
        </div>
        <Lista elementos={p.para} idioma={idioma} />
      </Banda>

      {/* N3: dudas, garantía, licencia y el cierre con el botón. */}
      <Banda tono="n3" className="grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col gap-6">
          <Nivel n={3}>{t.preguntas}</Nivel>
          <h2 className={`${titulo2} mt-1`}>{t.preguntasTitulo}</h2>
          <dl className="m-0 flex flex-col gap-4 text-[0.9375rem]">
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">
                {t.garantia} · {p.reembolso.dias} {t.dias}
              </dt>
              <dd className="m-0 max-w-[44ch] text-suave">
                <Txt t={p.reembolso.condiciones} idioma={idioma} />
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{t.licencia}</dt>
              <dd className="m-0 max-w-[44ch] text-suave">
                <Txt t={p.licencia} idioma={idioma} />
              </dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col gap-10">
          {p.preguntas.length > 0 && (
            <div className="border-t-2 border-texto">
              {p.preguntas.map((q, i) => (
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
          )}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-5">
              <Precio p={p} idioma={idioma} />
              <BotonComprar p={p} idioma={idioma} />
            </div>
            {mailto && (
              <a href={mailto} className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-senal">
                {t.otraDuda} →
              </a>
            )}
          </div>
        </div>
      </Banda>
    </article>
  );
}
