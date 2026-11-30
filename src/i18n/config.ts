// Idiomas que el sitio sabe manejar.
export const idiomas = ["es", "en"] as const;
export type Idioma = (typeof idiomas)[number];

// Idiomas que se publican. Para lanzar inglés: añade "en" aquí.
// La validación exigirá entonces que cada texto tenga su versión en inglés.
export const idiomasPublicados: readonly Idioma[] = ["es"];

export const idiomaPorDefecto: Idioma = "es";

export function esIdioma(valor: string): valor is Idioma {
  return (idiomas as readonly string[]).includes(valor);
}
