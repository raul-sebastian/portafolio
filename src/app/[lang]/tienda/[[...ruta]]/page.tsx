import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { textoPlano } from "@/components/Txt";
import { ListaTienda } from "@/components/tienda/ListaTienda";
import { PaginaProducto } from "@/components/tienda/PaginaProducto";
import { hayTienda, perfil, productosVisibles } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import type { Idioma } from "@/i18n/config";
import { idiomasPublicados } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string; ruta?: string[] }>;

// Una sola ruta para /tienda/ y /tienda/<producto>/. Así /tienda/ siempre se genera, aunque aún
// no haya productos (con «output: export», una ruta dinámica sin páginas rompe el build).
// Sin productos visibles, /tienda/ no está en el menú ni en el sitemap y no se indexa.
export const dynamicParams = false;
export function generateStaticParams() {
  return idiomasPublicados.flatMap((lang) => [
    { lang, ruta: [] },
    ...productosVisibles.map((p) => ({ lang, ruta: [p.slug] })),
  ]);
}

function buscar(ruta: string[] | undefined) {
  if (!ruta || ruta.length === 0) return null;
  return productosVisibles.find((p) => ruta.length === 1 && p.slug === ruta[0]);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, ruta } = await params;
  const idioma = lang as Idioma;
  const p = buscar(ruta);
  if (p === null) {
    const t = ui(idioma).tienda;
    const url = `/${idioma}/tienda/`;
    return {
      title: t.titulo,
      description: t.descripcion,
      alternates: { canonical: url },
      robots: hayTienda ? undefined : { index: false },
      openGraph: { type: "website", title: `${t.titulo} · ${perfil.nombre}`, description: t.descripcion, url, images: [imagenCompartir] },
    };
  }
  if (!p) return {};
  const titulo = textoPlano(p.nombre, idioma);
  const descripcion = textoPlano(p.frase, idioma);
  const url = `/${idioma}/tienda/${p.slug}/`;
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: url },
    robots: p.estado === "borrador" ? { index: false } : undefined,
    openGraph: { type: "website", title: `${titulo} · ${perfil.nombre}`, description: descripcion, url, images: [imagenCompartir] },
  };
}

export default async function PaginaTienda({ params }: { params: Params }) {
  const { lang, ruta } = await params;
  const idioma = lang as Idioma;
  const p = buscar(ruta);
  if (p === null) return <ListaTienda idioma={idioma} />;
  if (!p) notFound();
  return <PaginaProducto p={p} idioma={idioma} />;
}
