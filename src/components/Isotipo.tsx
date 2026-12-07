// Isotipo: una «S» hecha de tres capas apiladas, como el corte de la portada:
// arriba lo que se ve (ultramar), en medio la lógica (blanco) y abajo los datos (ámbar).
// Vector dibujado sobre una retícula isométrica de 30°; se pinta de abajo hacia arriba.
export function Isotipo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-1 -1 74.4 102"
      className={className}
      aria-hidden="true"
      focusable="false"
      strokeWidth={0.6}
      strokeLinejoin="round"
    >
      <path fill="#d98a3a" stroke="#d98a3a" d="M72.4 74.5 47.2 89.1 47.2 100.0 72.4 85.5Z" />
      <path fill="#ffb866" stroke="#ffb866" d="M0.0 61.8 47.2 89.1 47.2 100.0 0.0 72.7Z" />
      <path fill="#ffd29a" stroke="#ffd29a" d="M25.2 47.3 72.4 74.5 47.2 89.1 0.0 61.8Z" />
      <path fill="#a9b4cf" stroke="#a9b4cf" d="M72.4 61.8 47.2 76.4 47.2 89.1 72.4 74.5Z" />
      <path fill="#d5dcec" stroke="#d5dcec" d="M33.1 68.2 47.2 76.4 47.2 89.1 33.1 80.9Z" />
      <path fill="#ffffff" stroke="#ffffff" d="M58.3 53.6 72.4 61.8 47.2 76.4 33.1 68.2Z" />
      <path fill="#a9b4cf" stroke="#a9b4cf" d="M72.4 50.9 47.2 65.5 47.2 76.4 72.4 61.8Z" />
      <path fill="#d5dcec" stroke="#d5dcec" d="M0.0 38.2 47.2 65.5 47.2 76.4 0.0 49.1Z" />
      <path fill="#ffffff" stroke="#ffffff" d="M25.2 23.6 72.4 50.9 47.2 65.5 0.0 38.2Z" />
      <path fill="#1b3c8c" stroke="#1b3c8c" d="M39.4 19.1 14.2 33.6 14.2 46.4 39.4 31.8Z" />
      <path fill="#254fb5" stroke="#254fb5" d="M0.0 25.5 14.2 33.6 14.2 46.4 0.0 38.2Z" />
      <path fill="#4c78e0" stroke="#4c78e0" d="M25.2 10.9 39.4 19.1 14.2 33.6 0.0 25.5Z" />
      <path fill="#1b3c8c" stroke="#1b3c8c" d="M72.4 27.3 47.2 41.8 47.2 52.7 72.4 38.2Z" />
      <path fill="#254fb5" stroke="#254fb5" d="M0.0 14.5 47.2 41.8 47.2 52.7 0.0 25.5Z" />
      <path fill="#4c78e0" stroke="#4c78e0" d="M25.2 0.0 72.4 27.3 47.2 41.8 0.0 14.5Z" />
    </svg>
  );
}
