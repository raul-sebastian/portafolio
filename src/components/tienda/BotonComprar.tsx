import { MarcaPendiente } from "@/components/Txt";
import { esPendiente } from "@/content/pendiente";
import type { Producto } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** Lleva al Payment Link de Stripe: el cobro ocurre allá, este sitio nunca toca datos de pago. */
export function BotonComprar({ p, idioma }: { p: Producto; idioma: Idioma }) {
  if (esPendiente(p.compra)) return <MarcaPendiente nota={p.compra.nota} />;
  return (
    <a
      href={p.compra}
      className="inline-flex min-h-12 items-center gap-2 self-start bg-accion px-8 font-semibold text-sobre-accion transition-colors hover:bg-accion-hover"
    >
      {ui(idioma).tienda.comprar}
      <span aria-hidden="true">→</span>
    </a>
  );
}
