// Única fuente del isotipo: la usan la cabecera (Isotipo.tsx), el favicon (app/icon.tsx)
// y el ícono de Apple (app/apple-icon.tsx). Una «S» de tres capas sobre una retícula
// isométrica de 30°: ultramar arriba, blanco en medio y ámbar abajo. Cada capa tiene tres
// tonos (tapa, frente y costado) y se pinta de abajo hacia arriba.
export const ISOTIPO_CAJA = { ancho: 74.4, alto: 102 } as const;
export const ISOTIPO_VISTA = "-1 -1 74.4 102";

export const ISOTIPO_TRAZOS: readonly (readonly [color: string, trazo: string])[] = [
  ["#d98a3a", "M72.4 74.5 47.2 89.1 47.2 100.0 72.4 85.5Z"],
  ["#ffb866", "M0.0 61.8 47.2 89.1 47.2 100.0 0.0 72.7Z"],
  ["#ffd29a", "M25.2 47.3 72.4 74.5 47.2 89.1 0.0 61.8Z"],
  ["#a9b4cf", "M72.4 61.8 47.2 76.4 47.2 89.1 72.4 74.5Z"],
  ["#d5dcec", "M33.1 68.2 47.2 76.4 47.2 89.1 33.1 80.9Z"],
  ["#ffffff", "M58.3 53.6 72.4 61.8 47.2 76.4 33.1 68.2Z"],
  ["#a9b4cf", "M72.4 50.9 47.2 65.5 47.2 76.4 72.4 61.8Z"],
  ["#d5dcec", "M0.0 38.2 47.2 65.5 47.2 76.4 0.0 49.1Z"],
  ["#ffffff", "M25.2 23.6 72.4 50.9 47.2 65.5 0.0 38.2Z"],
  ["#1b3c8c", "M39.4 19.1 14.2 33.6 14.2 46.4 39.4 31.8Z"],
  ["#254fb5", "M0.0 25.5 14.2 33.6 14.2 46.4 0.0 38.2Z"],
  ["#4c78e0", "M25.2 10.9 39.4 19.1 14.2 33.6 0.0 25.5Z"],
  ["#1b3c8c", "M72.4 27.3 47.2 41.8 47.2 52.7 72.4 38.2Z"],
  ["#254fb5", "M0.0 14.5 47.2 41.8 47.2 52.7 0.0 25.5Z"],
  ["#4c78e0", "M25.2 0.0 72.4 27.3 47.2 41.8 0.0 14.5Z"],
];

/** Íconos del sitio, generados con estos trazos (app/icon.svg y app/apple-icon.png son rutas). */
export const ICONOS_SITIO = {
  icon: { url: "/icon.svg", type: "image/svg+xml" },
  apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
};
