import Link from "next/link";
import { MarcaCabecera } from "./MarcaCabecera";
import { hayTienda, perfil } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function Cabecera({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const inicio = `/${idioma}/`;
  const enlace =
    "inline-flex min-h-11 items-center text-[0.8125rem] font-medium text-texto underline-offset-[6px] hover:underline min-[380px]:text-sm sm:text-[0.9375rem]";
  // En celular: marca y «Contacto» arriba, y las secciones en una fila debajo (siempre a la vista).
  // Desde sm, todo en una línea.
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 pt-3 sm:flex-nowrap sm:gap-x-6 sm:px-6 sm:pb-3">
      <MarcaCabecera nombre={perfil.nombre} oficio={t.nav.oficio} inicio={inicio} />
      <nav
        aria-label={t.nav.principal}
        className="order-last -mx-4 mt-2 flex w-[calc(100%+2rem)] items-center justify-between border-t border-borde px-4 min-[380px]:justify-start min-[380px]:gap-x-6 sm:order-none sm:mx-0 sm:ml-auto sm:mt-0 sm:w-auto sm:border-t-0 sm:px-0"
      >
        <Link href={`${inicio}proyectos/`} className={enlace}>
          {t.nav.proyectos}
        </Link>
        <Link href={`${inicio}contratacion/`} className={enlace}>
          {t.nav.contratacion}
        </Link>
        <Link href={`${inicio}servicios/`} className={enlace}>
          {t.nav.servicios}
        </Link>
        {/* La tienda solo aparece cuando hay algo que vender. */}
        {hayTienda && (
          <Link href={`${inicio}tienda/`} className={enlace}>
            {t.nav.tienda}
          </Link>
        )}
      </nav>
      <Link
        href={`${inicio}contacto/`}
        className="inline-flex min-h-11 items-center bg-accion px-3 text-sm font-semibold text-sobre-accion hover:bg-accion-hover sm:px-4 sm:text-[0.9375rem]"
      >
        {t.nav.contacto}
      </Link>
    </header>
  );
}
