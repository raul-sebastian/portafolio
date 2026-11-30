import Link from "next/link";
import { perfil } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function Cabecera({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma);
  const inicio = `/${idioma}/`;
  const enlace = "inline-flex min-h-11 items-center text-[0.9375rem] text-suave hover:text-texto";
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
      <Link href={inicio} className="inline-flex min-h-11 items-center font-mono text-[0.9375rem] font-medium lowercase text-texto">
        {perfil.nombre}
      </Link>
      <nav aria-label={t.nav.principal} className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <Link href={`${inicio}#proyecto`} className={enlace}>
          {t.nav.proyecto}
        </Link>
        <Link href={`${inicio}#habilidades`} className={enlace}>
          {t.nav.habilidades}
        </Link>
        <Link href={`${inicio}#otros`} className={enlace}>
          {t.nav.otros}
        </Link>
        <Link
          href={`${inicio}#contacto`}
          className="inline-flex min-h-11 items-center rounded-lg border border-borde-fuerte px-4 text-[0.9375rem] text-texto hover:border-menta"
        >
          {t.nav.contacto}
        </Link>
      </nav>
    </header>
  );
}
