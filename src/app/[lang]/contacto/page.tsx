import type { Metadata } from "next";
import { Banda } from "@/components/Banda";
import { Contacto } from "@/components/Contacto";
import { perfil } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).contacto;
  const url = `/${idioma}/contacto/`;
  return {
    title: t.eyebrow,
    description: t.ayudaPagina,
    alternates: { canonical: url },
    openGraph: { type: "website", title: `${t.eyebrow} · ${perfil.nombre}`, description: t.ayudaPagina, url, images: [imagenCompartir] },
  };
}

// Contacto para cualquier visitante: empresas y clientes llegan aquí desde el menú.
export default async function PaginaContacto({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  return (
    <Banda tono="n0" crecer className="pb-20">
      <Contacto idioma={idioma} principal />
    </Banda>
  );
}
