// Entrega de la tienda: comprueba con Stripe que una compra está pagada y dice qué archivo le toca.
// La usan las funciones de Cloudflare en functions/api/. No depende de Cloudflare ni de Next:
// recibe `fetch` y el almacén como parámetros, así se prueba sin internet (entrega.test.ts).
import { esPendiente } from "../content/pendiente";
import { tienda } from "../content/tienda";
import type { Producto } from "../content/tipos";

/** Lo que las funciones reciben de Cloudflare (Settings → Variables and Secrets / Bindings). */
export interface Entorno {
  /** Llave restringida de Stripe, solo lectura de Checkout Sessions (rk_live_... o rk_test_...). Es un secreto. */
  STRIPE_CLAVE_LECTURA?: string;
  /** Almacén R2 privado con los archivos de la tienda. */
  ARCHIVOS_TIENDA?: Almacen;
}

/** Lo poco que se usa de un bucket R2. */
export interface Almacen {
  get(clave: string): Promise<{ body: ReadableStream; size: number } | null>;
}

export type Resultado =
  | { estado: "pagado"; producto: Producto }
  /** El pago existe pero aún no está cobrado (o se canceló a medias). */
  | { estado: "pendiente" }
  /** Pagado, pero hace más de tienda.diasDescarga días. */
  | { estado: "vencido" }
  /** Stripe no conoce esa compra, o se pagó algo que no es de esta tienda. */
  | { estado: "no-encontrado" }
  /** El identificador ni siquiera tiene la forma de uno de Stripe. */
  | { estado: "invalido" }
  /** Falta configuración o Stripe no respondió: no es culpa de quien compró. */
  | { estado: "error"; motivo: string };

/** Los identificadores de Checkout de Stripe: cs_test_... o cs_live_... */
const formatoSesion = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;

interface SesionStripe {
  status?: string;
  payment_status?: string;
  created?: number;
  line_items?: { data?: { price?: { product?: string } | null }[] };
}

/** Lo que se puede reemplazar en las pruebas: la red, el reloj y el catálogo. */
export interface Opciones {
  pedir?: typeof fetch;
  ahora?: Date;
  productos?: Producto[];
  diasDescarga?: number;
}

/** Pregunta a Stripe por la sesión de pago y la compara con la tienda. */
export async function verificarCompra(sesion: string | null, entorno: Entorno, opciones: Opciones = {}): Promise<Resultado> {
  const { pedir = fetch, ahora = new Date(), productos = tienda.productos, diasDescarga = tienda.diasDescarga } = opciones;
  if (!sesion || !formatoSesion.test(sesion)) return { estado: "invalido" };
  const clave = entorno.STRIPE_CLAVE_LECTURA;
  if (!clave) return { estado: "error", motivo: "Falta el secreto STRIPE_CLAVE_LECTURA en Cloudflare." };

  let respuesta: Response;
  try {
    respuesta = await pedir(`https://api.stripe.com/v1/checkout/sessions/${sesion}?expand[]=line_items`, {
      headers: { Authorization: `Bearer ${clave}` },
    });
  } catch {
    return { estado: "error", motivo: "Stripe no respondió." };
  }
  if (respuesta.status === 404) return { estado: "no-encontrado" };
  if (!respuesta.ok) return { estado: "error", motivo: `Stripe respondió ${respuesta.status}.` };

  const datos = (await respuesta.json()) as SesionStripe;
  const productosPagados = (datos.line_items?.data ?? []).map((l) => l.price?.product);
  const producto = productos.find(
    (p) => !esPendiente(p.entrega.productoStripe) && productosPagados.includes(p.entrega.productoStripe),
  );
  if (!producto) return { estado: "no-encontrado" };
  if (datos.status !== "complete" || datos.payment_status !== "paid") return { estado: "pendiente" };

  const dias = (ahora.getTime() / 1000 - (datos.created ?? 0)) / 86_400;
  if (dias > diasDescarga) return { estado: "vencido" };
  return { estado: "pagado", producto };
}

/** Estado HTTP de cada resultado, para las respuestas de las funciones. */
export const estadoHttp: Record<Resultado["estado"], number> = {
  pagado: 200,
  pendiente: 409,
  vencido: 410,
  "no-encontrado": 404,
  invalido: 400,
  error: 502,
};

/** Cabeceras comunes: nada de esto se guarda en caché ni se indexa. */
export const cabecerasPrivadas = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex",
  "Referrer-Policy": "no-referrer",
};

/** GET /api/compra?session_id=... → { estado, producto } en JSON, para la página de «gracias». */
export async function responderCompra(request: Request, entorno: Entorno, opciones: Opciones = {}): Promise<Response> {
  const sesion = new URL(request.url).searchParams.get("session_id");
  const r = await verificarCompra(sesion, entorno, opciones);
  if (r.estado === "error") console.error(`compra: ${r.motivo}`);
  const cuerpo = r.estado === "pagado" ? { estado: r.estado, producto: r.producto.slug } : { estado: r.estado };
  return Response.json(cuerpo, { status: estadoHttp[r.estado], headers: cabecerasPrivadas });
}

/** GET /api/descarga?session_id=... → el archivo, solo si la compra está pagada. */
export async function responderDescarga(request: Request, entorno: Entorno, opciones: Opciones = {}): Promise<Response> {
  const sesion = new URL(request.url).searchParams.get("session_id");
  const r = await verificarCompra(sesion, entorno, opciones);
  if (r.estado !== "pagado") {
    if (r.estado === "error") console.error(`descarga: ${r.motivo}`);
    return Response.json({ estado: r.estado }, { status: estadoHttp[r.estado], headers: cabecerasPrivadas });
  }
  const { archivo, nombreDescarga } = r.producto.entrega;
  const objeto = await entorno.ARCHIVOS_TIENDA?.get(archivo);
  if (!objeto) {
    console.error(`descarga: no está «${archivo}» en el almacén ARCHIVOS_TIENDA.`);
    return Response.json({ estado: "error" }, { status: 502, headers: cabecerasPrivadas });
  }
  return new Response(objeto.body, {
    headers: {
      ...cabecerasPrivadas,
      "Content-Type": tipoArchivo(nombreDescarga),
      "Content-Length": String(objeto.size),
      "Content-Disposition": `attachment; filename="${nombreDescarga}"`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function tipoArchivo(nombre: string): string {
  if (nombre.endsWith(".xlsx")) return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  if (nombre.endsWith(".pdf")) return "application/pdf";
  if (nombre.endsWith(".zip")) return "application/zip";
  return "application/octet-stream";
}
