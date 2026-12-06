import Link from "next/link";
import { MarcaCabecera } from "./MarcaCabecera";
import { perfil } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function Cabecera({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const inicio = `/${idioma}/`;
  // Las tres secciones caben en cualquier pantalla: en las de menos de 380 px la letra y los espacios se compactan.
  const enlace =
    "inline-flex min-h-11 items-center text-sm font-medium text-texto underline-offset-[6px] hover:underline max-[379px]:text-[0.8125rem] sm:text-[0.9375rem]";
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-3 px-4 py-3 sm:gap-x-4 sm:px-6">
      <MarcaCabecera nombre={perfil.nombre} monograma={perfil.marca.monograma} oficio={t.nav.oficio} inicio={inicio} />
      <nav aria-label={t.nav.principal} className="flex items-center gap-x-2.5 min-[380px]:gap-x-3 sm:gap-x-6">
        <Link href={`${inicio}proyectos/`} className={enlace}>
          {t.nav.proyectos}
        </Link>
        <Link href={`${inicio}contratacion/`} className={enlace}>
          {t.nav.contratacion}
        </Link>
        <Link
          href={`${inicio}contacto/`}
          className="inline-flex min-h-11 items-center bg-accion px-3 text-sm font-semibold text-sobre-accion hover:bg-accion-hover max-[379px]:px-2.5 max-[379px]:text-[0.8125rem] sm:px-4 sm:text-[0.9375rem]"
        >
          {t.nav.contacto}
        </Link>
      </nav>
    </header>
  );
}
