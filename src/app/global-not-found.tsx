import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { perfil } from "@/content";
import "./globals.css";

// 404 para cualquier dirección que no existe. Como el layout principal vive en
// [lang], esta página trae sus propias fuentes y estilos.
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

export const metadata: Metadata = {
  title: `Página no encontrada · ${perfil.nombre}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen leading-relaxed">
        <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-5 px-6 py-16">
          <p className="font-mono text-[0.8125rem] tracking-[0.04em] text-menta">Error 404</p>
          <h1 className="text-[clamp(2.25rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
            Esta página no existe
          </h1>
          <p className="max-w-[50ch] text-[1.0625rem] text-suave">
            Puede que el enlace esté mal escrito o que la página se haya movido.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/es/"
              className="inline-flex min-h-12 items-center rounded-lg bg-menta px-5 font-semibold text-[#06231a] hover:bg-menta-claro"
            >
              Ir al inicio
            </a>
            <a
              href="/es/#contacto"
              className="inline-flex min-h-12 items-center rounded-lg border border-borde-fuerte px-5 font-medium text-texto hover:border-menta"
            >
              Contacto
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
