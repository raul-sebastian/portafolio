import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";
import { textoPlano } from "@/components/Txt";
import { hayTienda, legal } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

// Términos de venta de la tienda: mientras no haya productos a la venta, no se enlazan ni se indexan.
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  return {
    title: textoPlano(legal.terminos.titulo, idioma),
    description: textoPlano(legal.terminos.intro, idioma),
    alternates: { canonical: `/${idioma}/terminos/` },
    robots: hayTienda ? undefined : { index: false },
  };
}

export default async function PaginaTerminos({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  return <PaginaLegal doc={legal.terminos} idioma={idioma} otro={{ href: `/${idioma}/privacidad/`, texto: ui(idioma).pie.privacidad }} />;
}
