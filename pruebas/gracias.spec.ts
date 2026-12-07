import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// La página a la que regresa Stripe después de pagar. Aquí la API (/api/compra) es de mentira:
// la de verdad es una función de Cloudflare y sus pruebas están en src/servidor/entrega.test.ts.
const sesion = "cs_test_a1B2c3D4e5F6g7H8";

async function conApi(page: Page, estado: number, cuerpo: object) {
  const pedidos: string[] = [];
  await page.route("**/api/compra?**", (ruta) => {
    pedidos.push(ruta.request().url());
    return ruta.fulfill({ status: estado, json: cuerpo });
  });
  return pedidos;
}

test("con la compra pagada aparece el botón de descarga", async ({ page }) => {
  const pedidos = await conApi(page, 200, { estado: "pagado", producto: "sistema-finanzas-personales" });
  await page.goto(`/es/tienda/gracias/?session_id=${sesion}`);
  await expect(page.getByRole("status")).toContainText("Tu pago está confirmado.");
  await expect(page.getByRole("status")).toContainText("Sistema de Finanzas Personales");
  await expect(page.getByRole("link", { name: "Descargar" })).toHaveAttribute("href", `/api/descarga?session_id=${sesion}`);
  expect(pedidos[0]).toContain(`/api/compra?session_id=${sesion}`);

  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

for (const [estado, http, texto] of [
  ["pendiente", 409, "todavía no aparece como pagado"],
  ["vencido", 410, "ya venció"],
  ["no-encontrado", 404, "No encontré esta compra"],
  ["error", 502, "No pude comprobar tu compra"],
] as const) {
  test(`compra ${estado}: lo explica, sin botón de descarga`, async ({ page }) => {
    await conApi(page, http, { estado });
    await page.goto(`/es/tienda/gracias/?session_id=${sesion}`);
    await expect(page.getByRole("status")).toContainText(texto);
    await expect(page.getByRole("link", { name: "Descargar" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /@/ })).toBeVisible();
  });
}

test("sin session_id no pregunta a la API", async ({ page }) => {
  const pedidos = await conApi(page, 200, { estado: "pagado", producto: "sistema-finanzas-personales" });
  await page.goto("/es/tienda/gracias/");
  await expect(page.getByRole("status")).toContainText("No encontré esta compra");
  expect(pedidos).toEqual([]);
});

test("la página de gracias no se indexa", async ({ page }) => {
  await conApi(page, 404, { estado: "no-encontrado" });
  await page.goto("/es/tienda/gracias/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
