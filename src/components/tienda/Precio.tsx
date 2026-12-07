import { pesos } from "@/components/formato";
import type { Producto } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const locales: Record<Idioma, string> = { es: "es-MX", en: "en-US" };

/** Precio del producto. Con promoción: el precio de lanzamiento grande, el normal tachado y hasta cuándo. */
export function Precio({ p, idioma, grande = false }: { p: Producto; idioma: Idioma; grande?: boolean }) {
  const t = ui(idioma).tienda;
  const tamano = grande ? "text-[clamp(2.75rem,5vw,3.5rem)]" : "text-[clamp(2rem,3.4vw,2.5rem)]";
  const actual = p.promocion?.precio ?? p.precio;
  // Mediodía UTC: la fecha no cambia de día por la zona horaria.
  const hasta = p.promocion
    ? new Date(`${p.promocion.hasta}T12:00:00Z`).toLocaleDateString(locales[idioma], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <p className="m-0 flex flex-wrap items-baseline gap-x-3">
        <span className={`${tamano} font-extrabold leading-none tracking-[-0.03em] [font-stretch:120%]`}>{pesos(actual)}</span>
        {p.promocion && (
          <span className="text-[1.0625rem] text-tenue">
            <span className="sr-only">{t.precioNormal}: </span>
            <s>{pesos(p.precio)}</s>
          </span>
        )}
      </p>
      {hasta && (
        <p className="m-0 font-mono text-xs uppercase tracking-[0.06em] text-senal">
          {t.lanzamiento} {hasta}
        </p>
      )}
    </div>
  );
}
