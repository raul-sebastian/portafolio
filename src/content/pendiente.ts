import type { Pendiente } from "./tipos";

/** Úsalo donde falte un dato real. Escribe en la nota qué hay que poner. */
export function pendiente(nota: string): Pendiente {
  return { __pendiente: true, nota };
}

export function esPendiente(valor: unknown): valor is Pendiente {
  return typeof valor === "object" && valor !== null && "__pendiente" in valor;
}
