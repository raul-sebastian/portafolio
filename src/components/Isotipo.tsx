import { ISOTIPO_TRAZOS, ISOTIPO_VISTA } from "./isotipo-trazos";

// Isotipo: una «S» hecha de tres capas apiladas. Los trazos viven en isotipo-trazos.ts.
export function Isotipo({ className }: { className?: string }) {
  return (
    <svg
      viewBox={ISOTIPO_VISTA}
      className={className}
      aria-hidden="true"
      focusable="false"
      strokeWidth={0.6}
      strokeLinejoin="round"
    >
      {ISOTIPO_TRAZOS.map(([color, trazo]) => (
        <path key={trazo} fill={color} stroke={color} d={trazo} />
      ))}
    </svg>
  );
}
