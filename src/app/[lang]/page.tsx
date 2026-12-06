import Link from "next/link";
import { Banda } from "@/components/Banda";
import { CorteCapas } from "@/components/CorteCapas";
import { Nivel } from "@/components/Nivel";
import { Txt } from "@/components/Txt";
import { perfil } from "@/content";
import { esPendiente } from "@/content/pendiente";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

// La portada es solo la superficie (N0): qué hago, quién soy y a dónde ir.
// Cada público baja a su página: Contratación (N1 a N4) y, más adelante, Servicios.
export default async function Inicio({ params }: { params: Promise<{ lang: string }> }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma);
  const { cv } = perfil.contacto;

  return (
    <>
      {/* Superficie (N0): lo único que vive en la portada. Lo demás está un nivel abajo, en su página. */}
      <Banda tono="n0" crecer className="flex flex-col justify-center py-5 lg:py-[clamp(1rem,3svh,2.5rem)]">
        <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-6 lg:gap-[clamp(0.875rem,2.6svh,1.5rem)]">
            <Nivel n={0}>{t.inicio.nivel}</Nivel>
            <h1 className="m-0 text-[clamp(2.75rem,7.4vw,4.5rem)] lg:text-[clamp(2.75rem,min(5.6vw,8.6svh),4.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em] [font-stretch:120%]">
              <Txt t={perfil.lema.linea1} idioma={idioma} />{" "}
              <span className="block text-transparent [-webkit-text-stroke:2px_var(--color-texto)]">
                <Txt t={perfil.lema.linea2} idioma={idioma} />
              </span>
            </h1>
            <div className="flex max-w-[34rem] flex-col gap-3 text-[1.0625rem] leading-relaxed text-suave lg:text-[clamp(1rem,2.2svh,1.125rem)]">
              <p className="m-0 font-semibold text-texto">
                <Txt t={perfil.presentacion} idioma={idioma} />
              </p>
              <p className="m-0">
                <Txt t={perfil.resumen} idioma={idioma} />
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/${idioma}/contratacion/`}
                className="inline-flex min-h-12 items-center bg-accion px-5 font-semibold text-sobre-accion hover:bg-accion-hover"
              >
                {t.inicio.contratame} →
              </Link>
              {!esPendiente(cv) && (
                <a
                  href={cv}
                  className="inline-flex min-h-12 items-center border-2 border-texto px-5 font-semibold text-texto hover:bg-texto hover:text-fondo"
                >
                  {t.inicio.descargarCv}
                </a>
              )}
            </div>
          </div>

          <CorteCapas idioma={idioma} />
        </div>

      </Banda>

    </>
  );
}
