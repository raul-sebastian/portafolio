import Link from "next/link";
import { MarcaCabecera } from "./MarcaCabecera";
import { perfil } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function Cabecera({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const inicio = `/${idioma}/`;
  const enlace = "hidden min-h-11 items-center text-[0.9375rem] font-medium text-texto underline-offset-[6px] hover:underline sm:inline-flex";
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-6 px-6 py-5">
      <MarcaCabecera nombre={perfil.nombre} oficio={t.nav.oficio} inicio={inicio} />
      <nav aria-label={t.nav.principal} className="flex items-center gap-x-6">
        <Link href={`${inicio}contratacion/`} className={enlace}>
          {t.nav.contratacion}
        </Link>
        <Link
          href={`${inicio}contratacion/#contacto`}
          className="inline-flex min-h-11 items-center bg-accion px-4 text-[0.9375rem] font-semibold text-fondo hover:bg-accion-hover"
        >
          {t.nav.contacto}
        </Link>
      </nav>
    </header>
  );
}
