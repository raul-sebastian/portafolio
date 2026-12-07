import { expect, test } from "@playwright/test";
import { paginasDelSitio } from "./paginas";

const paginas = paginasDelSitio();

test.describe("cada página", () => {
  for (const ruta of paginas) {
    test(`${ruta} carga bien, sin errores ni desborde`, async ({ page }) => {
      const errores: string[] = [];
      page.on("pageerror", (e) => errores.push(e.message));
      page.on("console", (m) => m.type() === "error" && errores.push(m.text()));

      const respuesta = await page.goto(ruta);
      expect(respuesta?.status(), "estado HTTP").toBe(200);
      await expect(page.locator("h1"), "una sola h1").toHaveCount(1);
      await expect(page).toHaveTitle(/Raúl Sebastián/);
      await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();

      const desborde = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(desborde, "desborde horizontal (px)").toBeLessThanOrEqual(0);
      expect(errores, "errores en la consola").toEqual([]);
    });
  }
});

test("el menú lleva a cada sección", async ({ page }) => {
  await page.goto("/es/");
  const menu = page.getByRole("navigation", { name: "Secciones" });
  for (const [enlace, ruta] of [
    ["Proyectos", "/es/proyectos/"],
    ["Contratación", "/es/contratacion/"],
    ["Servicios", "/es/servicios/"],
  ] as const) {
    await menu.getByRole("link", { name: enlace }).click();
    await expect(page).toHaveURL(ruta);
    await expect(page.locator("h1")).toBeVisible();
  }
  await page.getByRole("banner").getByRole("link", { name: "Contacto" }).click();
  await expect(page).toHaveURL("/es/contacto/");
});

test("las dos puertas de la portada", async ({ page }) => {
  await page.goto("/es/");
  await page.getByRole("link", { name: /Contrátame/ }).click();
  await expect(page).toHaveURL("/es/contratacion/");
  await page.goto("/es/");
  await page.getByRole("link", { name: /Tengo un proyecto/ }).click();
  await expect(page).toHaveURL("/es/servicios/");
});

test("la raíz manda a /es/", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL("/es/");
});

test("una dirección que no existe responde 404 con salida", async ({ page }) => {
  const respuesta = await page.goto("/es/no-existe/");
  expect(respuesta?.status()).toBe(404);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.getByRole("link").first()).toBeVisible();
});

test("un enlace #componente abre esa pestaña de la arquitectura", async ({ page }) => {
  await page.goto("/es/proyectos/expediente-clinico/#componente-autorizacion");
  await expect(page.getByRole("tab", { name: /Control de acceso/ })).toHaveAttribute("aria-selected", "true");
  // Con las flechas se cambia de pestaña (patrón de pestañas de WAI-ARIA).
  await page.getByRole("tab", { name: /Control de acceso/ }).press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Acceso a datos/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: /Acceso a datos/ })).toBeFocused();
});

test("el correo de Servicios llega con la guía escrita", async ({ page }) => {
  await page.goto("/es/servicios/");
  const href = await page.getByRole("link", { name: /Escribirme/ }).getAttribute("href");
  expect(href).toMatch(/^mailto:/);
  expect(decodeURIComponent(href ?? "")).toContain("Qué problema quieres resolver");
});

test("las preguntas frecuentes se abren", async ({ page }) => {
  await page.goto("/es/servicios/");
  const pregunta = page.locator("details").first();
  await pregunta.locator("summary").click();
  await expect(pregunta).toHaveAttribute("open", "");
});

test.describe("la portada cabe en una pantalla", () => {
  test.skip(({ isMobile }) => isMobile, "en celular es normal desplazarse");
  for (const [ancho, alto] of [
    [1920, 1080],
    [1440, 900],
    [1366, 657],
    [1280, 720],
    [1024, 700],
  ]) {
    test(`${ancho}×${alto}`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: alto });
      await page.goto("/es/");
      const sobra = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
      expect(sobra, "desplazamiento vertical (px)").toBeLessThanOrEqual(0);
    });
  }
});

test("la tienda solo aparece en el menú cuando tiene productos", async ({ page }) => {
  const conTienda = paginas.some((ruta) => ruta.endsWith("/tienda/"));
  await page.goto("/es/");
  await expect(page.getByRole("navigation", { name: "Secciones" }).getByRole("link", { name: "Tienda" })).toHaveCount(conTienda ? 1 : 0);

  await page.goto("/es/tienda/");
  if (!conTienda) {
    // Oculta: sigue existiendo, pero no se indexa.
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    return;
  }
  // Con productos: cada uno tiene su página, su botón lleva a Stripe y los términos están a la vista.
  for (const ruta of paginas.filter((r) => /\/tienda\/[^/]+\/$/.test(r))) {
    await page.goto(ruta);
    await expect(page.getByRole("link", { name: "Comprar" }).first()).toHaveAttribute("href", /^https:\/\/buy\.stripe\.com\//);
    await expect(page.getByRole("main").getByRole("link", { name: "Términos de venta" })).toHaveAttribute("href", "/es/terminos/");
  }
});

test("el aviso de privacidad está en el pie; los términos, solo con tienda", async ({ page }) => {
  const conTienda = paginas.some((ruta) => ruta.endsWith("/tienda/"));
  await page.goto("/es/");
  const pie = page.getByRole("contentinfo");
  await pie.getByRole("link", { name: "Aviso de privacidad" }).click();
  await expect(page).toHaveURL("/es/privacidad/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Aviso de privacidad");
  // Los datos del responsable se rellenan: no quedan marcas sin sustituir.
  await expect(page.getByRole("main")).not.toContainText("{");
  await expect(page.getByRole("main").getByRole("link", { name: /@/ }).first()).toHaveAttribute("href", /^mailto:/);

  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Términos de venta" })).toHaveCount(conTienda ? 1 : 0);
  await page.goto("/es/terminos/");
  await expect(page.getByRole("main")).not.toContainText("{");
  if (!conTienda) await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
