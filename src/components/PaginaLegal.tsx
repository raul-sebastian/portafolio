import Link from "next/link";
import { Fragment } from "react";
import { Banda } from "@/components/Banda";
import { Etiqueta } from "@/components/Etiqueta";
import { textoPlano } from "@/components/Txt";
import { legal, perfil, tienda } from "@/content";
import { esPendiente } from "@/content/pendiente";
import type { DocumentoLegal, Texto } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const locales: Record<Idioma, string> = { es: "es-MX", en: "en-US" };

/** Rellena {responsable}, {domicilio} y {dias}; {correo} se vuelve un enlace. */
function TextoLegal({ t, idioma }: { t: Texto; idioma: Idioma }) {
  const { correo } = perfil.contacto;
  const texto = textoPlano(t, idioma)
    .replaceAll("{responsable}", legal.responsable)
    .replaceAll("{domicilio}", legal.domicilio)
    .replaceAll("{dias}", String(tienda.diasDescarga));
  return (
    <>
      {texto.split("{correo}").map((parte, i) => (
        <Fragment key={i}>
          {i > 0 &&
            (esPendiente(correo) ? (
              "—"
            ) : (
              <a href={`mailto:${correo}`} className="font-mono text-[0.9375rem] text-enlace hover:text-enlace-hover">
                {correo}
              </a>
            ))}
          {parte}
        </Fragment>
      ))}
    </>
  );
}

/** Aviso de privacidad o términos de venta: texto largo, legible, con sus secciones numeradas. */
export function PaginaLegal({ doc, idioma, otro }: { doc: DocumentoLegal; idioma: Idioma; otro?: { href: string; texto: string } }) {
  const t = ui(idioma).legal;
  const fecha = new Date(`${legal.actualizado}T12:00:00Z`).toLocaleDateString(locales[idioma], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <Banda tono="n0" crecer className="flex flex-col gap-6 pb-20 pt-10 sm:pt-14">
      <Etiqueta>
        {t.actualizado}: {fecha}
      </Etiqueta>
      <h1 className="m-0 max-w-[16ch] text-[clamp(2.5rem,6.4vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:120%]">
        <TextoLegal t={doc.titulo} idioma={idioma} />
      </h1>
      <p className="m-0 max-w-[62ch] text-[1.125rem] leading-relaxed text-suave">
        <TextoLegal t={doc.intro} idioma={idioma} />
      </p>
      <ol className="m-0 mt-4 flex max-w-[68ch] list-none flex-col border-t-2 border-texto p-0">
        {doc.secciones.map((s, i) => (
          <li key={i} className="flex flex-col gap-3 border-b border-borde py-6">
            <h2 className="m-0 flex gap-4 text-[1.25rem] font-bold">
              <span className="font-mono text-sm font-normal leading-8 text-tenue">{String(i + 1).padStart(2, "0")}</span>
              <TextoLegal t={s.titulo} idioma={idioma} />
            </h2>
            {s.parrafos.map((p, j) => (
              <p key={j} className="m-0 pl-10 text-[1rem] text-suave">
                <TextoLegal t={p} idioma={idioma} />
              </p>
            ))}
          </li>
        ))}
      </ol>
      {otro && (
        <p className="m-0 text-[0.9375rem] text-suave">
          {t.otro}:{" "}
          <Link href={otro.href} className="font-semibold text-texto underline decoration-2 underline-offset-[6px] hover:decoration-senal">
            {otro.texto}
          </Link>
        </p>
      )}
    </Banda>
  );
}
