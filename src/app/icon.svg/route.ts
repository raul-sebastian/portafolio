import { ISOTIPO_CAJA, ISOTIPO_TRAZOS, ISOTIPO_VISTA } from "@/components/isotipo-trazos";

// Favicon en SVG, armado al compilar con los mismos trazos de la cabecera.
// Es una ruta (y no un archivo icon.svg) para no repetir los trazos en dos lugares.
export const dynamic = "force-static";

export function GET() {
  const escala = 0.84;
  const ancho = ISOTIPO_CAJA.ancho * escala;
  const alto = ISOTIPO_CAJA.alto * escala;
  const trazos = ISOTIPO_TRAZOS.map(([color, trazo]) => `<path fill="${color}" stroke="${color}" d="${trazo}"/>`).join("");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
    `<rect width="100" height="100" fill="#080c1a"/>` +
    `<svg x="${(100 - ancho) / 2}" y="${(100 - alto) / 2}" width="${ancho}" height="${alto}" viewBox="${ISOTIPO_VISTA}" stroke-width=".6" stroke-linejoin="round">${trazos}</svg>` +
    `</svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
