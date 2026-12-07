import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { paginasDelSitio } from "./paginas";

// axe revisa cada página contra WCAG 2.2 A y AA: contraste, nombres de enlaces y botones,
// estructura de encabezados, atributos ARIA, etc. Una sola falla detiene el CI.
for (const ruta of paginasDelSitio()) {
  test(`${ruta} cumple WCAG 2.2 AA (axe)`, async ({ page }) => {
    await page.goto(ruta);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const resumen = violations.map((v) => `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`);
    expect(resumen, resumen.join("\n\n")).toEqual([]);
  });
}
