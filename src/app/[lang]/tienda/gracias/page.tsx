import type { Metadata } from "next";
import Link from "next/link";
import { Banda } from "@/components/Banda";
import { Etiqueta } from "@/components/Etiqueta";
import { textoPlano } from "@/components/Txt";
import { EstadoCompra } from "@/components/tienda/EstadoCompra";
import { perfil, tienda } from "@/content";
import { esPendiente } from "@/content/pendiente";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

// A esta página regresa Stripe después de pagar (?session_id=...). Existe aunque la tienda
// esté oculta, para poder probar el cobro antes del lanzamiento. Nunca se indexa.
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).gracias;
  return { title: t.titulo, description: t.descripcion, robots: { index: false, follow: false } };
}

export default async function PaginaGracias({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).gracias;
  const { correo } = perfil.contacto;
  const productos = Object.fromEntries(tienda.productos.map((p) => [p.slug, textoPlano(p.nombre, idioma)]));

  return (
    <Banda tono="n0" crecer className="flex flex-col gap-6 pb-20 pt-10 sm:pt-14">
      <Etiqueta>{t.eyebrow}</Etiqueta>
      <h1 className="m-0 max-w-[16ch] text-[clamp(2.5rem,6.4vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:120%]">
        {t.titulo}
      </h1>
      <EstadoCompra
        productos={productos}
        textos={{
          comprobando: t.comprobando,
          pagado: t.pagado,
          descargar: t.descargar,
          dura: t.dura.replace("{dias}", String(tienda.diasDescarga)),
          pendiente: t.pendiente,
          vencido: t.vencido,
          noEncontrado: t.noEncontrado,
          error: t.error,
        }}
      />
      {!esPendiente(correo) && (
        <p className="m-0 mt-6 max-w-[60ch] text-[0.9375rem] text-suave">
          {t.ayuda}{" "}
          <a href={`mailto:${correo}?subject=${encodeURIComponent(t.asunto)}`} className="font-mono text-enlace hover:text-enlace-hover">
            {correo}
          </a>
        </p>
      )}
      <p className="m-0 flex flex-wrap gap-x-6 text-[0.9375rem] text-suave">
        <Link href={`/${idioma}/tienda/`} className="inline-flex min-h-11 items-center hover:text-texto">
          ← {t.volver}
        </Link>
        <Link href={`/${idioma}/terminos/`} className="inline-flex min-h-11 items-center hover:text-texto">
          {ui(idioma).pie.terminos}
        </Link>
        <Link href={`/${idioma}/privacidad/`} className="inline-flex min-h-11 items-center hover:text-texto">
          {ui(idioma).pie.privacidad}
        </Link>
      </p>
    </Banda>
  );
}
