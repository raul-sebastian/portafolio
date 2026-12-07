// Pruebas de la entrega sin internet: Stripe y el almacén son de mentira.
// Corre con: npm run probar (o solo estas: npx tsx --test src/servidor/*.test.ts)
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { tienda } from "../content/tienda";
import type { Producto } from "../content/tipos";
import { type Almacen, responderCompra, responderDescarga, verificarCompra } from "./entrega";

const producto: Producto = {
  ...tienda.productos[0],
  slug: "producto-de-prueba",
  entrega: { productoStripe: "prod_PRUEBA", archivo: "pruebas/archivo.xlsx", nombreDescarga: "Archivo.xlsx" },
};
const sesion = "cs_test_a1B2c3D4e5F6g7H8";
const ahora = new Date("2027-01-10T12:00:00Z");
const haceDias = (n: number) => Math.floor(ahora.getTime() / 1000) - n * 86_400;
const entorno = { STRIPE_CLAVE_LECTURA: "rk_test_falsa" };

/** Un Stripe falso que siempre responde lo mismo y recuerda qué le pidieron. */
function stripe(estado: number, cuerpo: unknown) {
  const pedidos: { url: string; autorizacion: string | null }[] = [];
  const pedir = (async (url: string | URL | Request, init?: RequestInit) => {
    pedidos.push({ url: String(url), autorizacion: new Headers(init?.headers).get("Authorization") });
    return Response.json(cuerpo, { status: estado });
  }) as typeof fetch;
  return { pedir, pedidos };
}

const sesionStripe = (cambios: object = {}) => ({
  status: "complete",
  payment_status: "paid",
  created: haceDias(1),
  line_items: { data: [{ price: { product: "prod_PRUEBA" } }] },
  ...cambios,
});

const opciones = (pedir: typeof fetch) => ({ pedir, ahora, productos: [producto], diasDescarga: 30 });

describe("verificarCompra", () => {
  test("una compra pagada de un producto de la tienda se entrega", async () => {
    const { pedir, pedidos } = stripe(200, sesionStripe());
    const r = await verificarCompra(sesion, entorno, opciones(pedir));
    assert.equal(r.estado, "pagado");
    assert.equal(r.estado === "pagado" && r.producto.slug, "producto-de-prueba");
    assert.equal(pedidos[0].url, `https://api.stripe.com/v1/checkout/sessions/${sesion}?expand[]=line_items`);
    assert.equal(pedidos[0].autorizacion, "Bearer rk_test_falsa");
  });

  test("un identificador con forma rara no llega a Stripe", async () => {
    for (const malo of [null, "", "cs_test_", "pi_123456789012", "cs_test_abc/../../v1/charges", `${sesion}?x=1`]) {
      const { pedir, pedidos } = stripe(200, sesionStripe());
      assert.equal((await verificarCompra(malo, entorno, opciones(pedir))).estado, "invalido", String(malo));
      assert.equal(pedidos.length, 0);
    }
  });

  test("sin pagar todavía, o cancelada, queda pendiente", async () => {
    for (const cambios of [{ payment_status: "unpaid" }, { status: "open" }, { status: "expired", payment_status: "unpaid" }]) {
      const { pedir } = stripe(200, sesionStripe(cambios));
      assert.equal((await verificarCompra(sesion, entorno, opciones(pedir))).estado, "pendiente");
    }
  });

  test("lo pagado tiene que ser un producto de esta tienda", async () => {
    const { pedir } = stripe(200, sesionStripe({ line_items: { data: [{ price: { product: "prod_DE_OTRA_COSA" } }] } }));
    assert.equal((await verificarCompra(sesion, entorno, opciones(pedir))).estado, "no-encontrado");
  });

  test("una compra que Stripe no conoce no se entrega", async () => {
    const { pedir } = stripe(404, { error: { type: "invalid_request_error" } });
    assert.equal((await verificarCompra(sesion, entorno, opciones(pedir))).estado, "no-encontrado");
  });

  test("el enlace vence después de los días de descarga", async () => {
    const { pedir } = stripe(200, sesionStripe({ created: haceDias(31) }));
    assert.equal((await verificarCompra(sesion, entorno, opciones(pedir))).estado, "vencido");
    const { pedir: pedir2 } = stripe(200, sesionStripe({ created: haceDias(29) }));
    assert.equal((await verificarCompra(sesion, entorno, opciones(pedir2))).estado, "pagado");
  });

  test("sin llave, o si Stripe falla, es un error nuestro, no del comprador", async () => {
    const { pedir } = stripe(200, sesionStripe());
    assert.equal((await verificarCompra(sesion, {}, opciones(pedir))).estado, "error");
    const { pedir: caido } = stripe(500, {});
    assert.equal((await verificarCompra(sesion, entorno, opciones(caido))).estado, "error");
    const sinRed = (async () => {
      throw new TypeError("fetch failed");
    }) as typeof fetch;
    assert.equal((await verificarCompra(sesion, entorno, opciones(sinRed))).estado, "error");
  });
});

describe("respuestas de las funciones", () => {
  const peticion = (ruta: string) => new Request(`https://ejemplo.test${ruta}?session_id=${sesion}`);
  const almacen = (contenido: string | null): Almacen => ({
    get: async (clave) => {
      assert.equal(clave, "pruebas/archivo.xlsx");
      if (contenido === null) return null;
      const bytes = new TextEncoder().encode(contenido);
      return { body: new Blob([bytes]).stream(), size: bytes.length };
    },
  });

  test("/api/compra dice el estado y el producto, sin datos del comprador", async () => {
    const { pedir } = stripe(200, sesionStripe({ customer_details: { email: "alguien@ejemplo.com" } }));
    const r = await responderCompra(peticion("/api/compra"), entorno, opciones(pedir));
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { estado: "pagado", producto: "producto-de-prueba" });
    assert.equal(r.headers.get("Cache-Control"), "private, no-store");
  });

  test("/api/descarga entrega el archivo con su nombre", async () => {
    const { pedir } = stripe(200, sesionStripe());
    const r = await responderDescarga(peticion("/api/descarga"), { ...entorno, ARCHIVOS_TIENDA: almacen("contenido") }, opciones(pedir));
    assert.equal(r.status, 200);
    assert.equal(await r.text(), "contenido");
    assert.equal(r.headers.get("Content-Disposition"), 'attachment; filename="Archivo.xlsx"');
    assert.match(r.headers.get("Content-Type") ?? "", /spreadsheetml/);
  });

  test("/api/descarga no entrega nada si no está pagado", async () => {
    const { pedir } = stripe(200, sesionStripe({ payment_status: "unpaid" }));
    const r = await responderDescarga(peticion("/api/descarga"), { ...entorno, ARCHIVOS_TIENDA: almacen("secreto") }, opciones(pedir));
    assert.equal(r.status, 409);
    assert.doesNotMatch(await r.text(), /secreto/);
  });

  test("/api/descarga avisa si falta el archivo en el almacén", async () => {
    const { pedir } = stripe(200, sesionStripe());
    const original = console.error;
    console.error = () => {};
    const r = await responderDescarga(peticion("/api/descarga"), { ...entorno, ARCHIVOS_TIENDA: almacen(null) }, opciones(pedir));
    console.error = original;
    assert.equal(r.status, 502);
  });
});
