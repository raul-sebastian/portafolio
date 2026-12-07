import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Cabecera } from "@/components/Cabecera";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { EnlaceArriba } from "@/components/EnlaceArriba";
import { ICONOS_SITIO } from "@/components/isotipo-trazos";
import { textoPlano } from "@/components/Txt";
import { hayTienda, perfil } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import { datosPersona } from "@/content/datos-estructurados";
import { esIdioma, idiomasPublicados } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import "../globals.css";

// Archivo variable con eje de anchura: los títulos usan la versión expandida.
const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

// Solo se generan los idiomas publicados; cualquier otro da 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return idiomasPublicados.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!esIdioma(lang)) return {};
  const titulo = `${perfil.nombre} · ${textoPlano(perfil.rol, lang)}`;
  const descripcion = textoPlano(perfil.resumen, lang);
  return {
    metadataBase: new URL(perfil.sitio),
    title: { default: titulo, template: `%s · ${perfil.nombre}` },
    description: descripcion,
    alternates: { canonical: `/${lang}/` },
    openGraph: { type: "website", title: titulo, description: descripcion, url: `/${lang}/`, images: [imagenCompartir] },
    twitter: { card: "summary_large_image" },
    icons: ICONOS_SITIO,
  };
}

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-svh flex-col leading-relaxed">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-accion focus:px-4 focus:py-2 focus:text-sobre-accion"
        >
          {ui(lang).saltar}
        </a>
        {/* Barra superior, del mismo tono que el pie: enmarca la página arriba y abajo. */}
        <div className="tono-n3 border-b border-borde">
          <Cabecera idioma={lang} />
        </div>
        <DatosEstructurados datos={datosPersona(lang)} />
        <main id="contenido" className="flex flex-1 flex-col">
          {children}
        </main>
        <footer className="tono-n3 border-t border-borde">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4 font-mono text-[0.8125rem] text-tenue">
            <span>
              © {new Date().getFullYear()} {perfil.nombre}
            </span>
            <span className="flex flex-wrap gap-x-6">
              <Link href={`/${lang}/sobre-mi/`} className="inline-flex min-h-11 items-center hover:text-texto">
                {ui(lang).pie.sobreMi}
              </Link>
              <Link href={`/${lang}/privacidad/`} className="inline-flex min-h-11 items-center hover:text-texto">
                {ui(lang).pie.privacidad}
              </Link>
              {hayTienda && (
                <Link href={`/${lang}/terminos/`} className="inline-flex min-h-11 items-center hover:text-texto">
                  {ui(lang).pie.terminos}
                </Link>
              )}
              {perfil.codigoSitio && (
                <a href={perfil.codigoSitio} className="inline-flex min-h-11 items-center hover:text-texto">
                  {ui(lang).pie.codigo} <span aria-hidden="true">&nbsp;↗</span>
                </a>
              )}
              <EnlaceArriba texto={ui(lang).pie.arriba} portada={`/${lang}/`} />
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
