import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";
import { textoPlano } from "@/components/Txt";
import { hayTienda, legal } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  return {
    title: textoPlano(legal.privacidad.titulo, idioma),
    description: textoPlano(legal.privacidad.intro, idioma),
    alternates: { canonical: `/${idioma}/privacidad/` },
  };
}

export default async function PaginaPrivacidad({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  const otro = hayTienda ? { href: `/${idioma}/terminos/`, texto: ui(idioma).pie.terminos } : undefined;
  return <PaginaLegal doc={legal.privacidad} idioma={idioma} otro={otro} />;
}
