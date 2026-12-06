import Link from "next/link";
import { Banda } from "@/components/Banda";
import { CorteCapas } from "@/components/CorteCapas";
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
  const { correo } = perfil.contacto;

  return (
    <>
      {/* Superficie: lo único que vive en la portada. Lo demás está un nivel abajo, en su página. */}
      <Banda tono="n0" crecer className="flex flex-col justify-center py-5 lg:py-[clamp(1rem,3svh,2.5rem)]">
        <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-6 lg:gap-[clamp(1rem,3svh,1.75rem)]">
            <p className="m-0 font-mono text-[0.8125rem] uppercase tracking-[0.14em] text-senal">
              <Txt t={perfil.rol} idioma={idioma} />
            </p>
            <h1 className="m-0 text-[clamp(2.75rem,7.4vw,4.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em] [font-stretch:120%] lg:text-[clamp(2.75rem,min(5.4vw,9.2svh),4.5rem)]">
              <Txt t={perfil.lema.linea1} idioma={idioma} />{" "}
              <span className="block text-transparent [-webkit-text-stroke:2px_var(--color-texto)]">
                <Txt t={perfil.lema.linea2} idioma={idioma} />
              </span>
            </h1>
            <p className="m-0 max-w-[32rem] text-[1.0625rem] leading-relaxed text-suave lg:text-[clamp(1rem,2.3svh,1.1875rem)]">
              <Txt t={perfil.bajada} idioma={idioma} />
            </p>

            {/* Dos puertas, una por objetivo: empleo (con su página) y freelance (por ahora, por correo). */}
            <div className="grid gap-3 pt-1 sm:grid-cols-2 sm:max-w-[34rem]">
              <Link
                href={`/${idioma}/contratacion/`}
                className="group flex flex-col gap-0.5 bg-accion px-5 py-3 text-sobre-accion hover:bg-accion-hover"
              >
                <span className="font-semibold">
                  {t.inicio.empresa} <span aria-hidden="true">→</span>
                </span>
                <span className="text-[0.8125rem] opacity-80">{t.inicio.empresaNota}</span>
              </Link>
              {!esPendiente(correo) && (
                <a
                  href={`mailto:${correo}?subject=${encodeURIComponent(t.inicio.freelanceAsunto)}`}
                  className="group flex flex-col gap-0.5 border-2 border-texto px-5 py-[0.625rem] text-texto hover:bg-texto hover:text-fondo"
                >
                  <span className="font-semibold">
                    {t.inicio.freelance} <span aria-hidden="true">→</span>
                  </span>
                  <span className="text-[0.8125rem] opacity-80">{t.inicio.freelanceNota}</span>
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
