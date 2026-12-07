// Sirve la carpeta out/ como lo hace Cloudflare Pages, para las pruebas de Playwright:
// una carpeta responde con su index.html y lo que no existe, con 404.html y estado 404.
// Uso: node scripts/servir.mjs [puerto]
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const raiz = join(process.cwd(), "out");
const puerto = Number(process.argv[2] ?? 4321);
const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

createServer((peticion, respuesta) => {
  const ruta = normalize(decodeURIComponent((peticion.url ?? "/").split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  let archivo = join(raiz, ruta);
  if (existsSync(archivo) && statSync(archivo).isDirectory()) archivo = join(archivo, "index.html");
  const existe = existsSync(archivo) && statSync(archivo).isFile();
  if (!existe) archivo = join(raiz, "404.html");
  respuesta.writeHead(existe ? 200 : 404, { "Content-Type": tipos[extname(archivo)] ?? "application/octet-stream" });
  createReadStream(archivo).pipe(respuesta);
}).listen(puerto, () => console.log(`Sirviendo out/ en http://localhost:${puerto}`));
