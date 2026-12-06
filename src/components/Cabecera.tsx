import Link from "next/link";
import { MarcaCabecera } from "./MarcaCabecera";
import { perfil } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function Cabecera({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const inicio = `/${idioma}/`;
  const enlace = "inline-flex min-h-11 items-center text-sm font-medium sm:text-[0.9375rem] text-texto underline-offset-[6px] hover:underline";
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-4 px-4 py-3 sm:px-6">
      <MarcaCabecera nombre={perfil.nombre} monograma={perfil.marca.monograma} oficio={t.nav.oficio} inicio={inicio} />
      <nav aria-label={t.nav.principal} className="flex items-center gap-x-3 sm:gap-x-6">
        <Link href={`${inicio}proyectos/`} className={enlace}>
          {t.nav.proyectos}
        </Link>
        {/* En pantallas muy angostas no cabe; ahí se llega con el botón de la portada. */}
        <Link href={`${inicio}contratacion/`} className={`${enlace} max-[379px]:hidden`}>
          {t.nav.contratacion}
        </Link>
        <Link
          href={`${inicio}contacto/`}
          className="inline-flex min-h-11 items-center bg-accion px-3 text-sm font-semibold sm:px-4 sm:text-[0.9375rem] text-sobre-accion hover:bg-accion-hover"
        >
          {t.nav.contacto}
        </Link>
      </nav>
    </header>
  );
}
