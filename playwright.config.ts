import { defineConfig, devices } from "@playwright/test";

// Pruebas de navegación y accesibilidad sobre el sitio ya compilado (out/).
// Antes: npm run build. Luego: npm run probar.
const puerto = 4321;

export default defineConfig({
  testDir: "pruebas",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://localhost:${puerto}`,
    trace: "off",
    // Las animaciones de la portada no cambian lo que se prueba; quietas, las pruebas no dependen del tiempo.
    contextOptions: { reducedMotion: "reduce" },
    // Solo si tu Chromium está en otra ruta: CHROMIUM=/ruta/al/chrome npm run probar
    launchOptions: process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {},
  },
  projects: [
    { name: "escritorio", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `node scripts/servir.mjs ${puerto}`,
    url: `http://localhost:${puerto}/es/`,
    reuseExistingServer: !process.env.CI,
  },
});
