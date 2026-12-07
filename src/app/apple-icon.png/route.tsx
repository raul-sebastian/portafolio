import { ImageResponse } from "next/og";
import { ISOTIPO_CAJA, ISOTIPO_TRAZOS, ISOTIPO_VISTA } from "@/components/isotipo-trazos";

// Ícono para la pantalla de inicio en iPhone y iPad, generado al compilar con los mismos
// trazos de la cabecera. Es una ruta (y no un archivo .png) para no repetir los trazos.
export const dynamic = "force-static";
const size = { width: 180, height: 180 };

export function GET() {
  const alto = size.height * 0.84;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080c1a",
        }}
      >
        <svg
          width={(alto * ISOTIPO_CAJA.ancho) / ISOTIPO_CAJA.alto}
          height={alto}
          viewBox={ISOTIPO_VISTA}
          strokeWidth={0.6}
          strokeLinejoin="round"
        >
          {ISOTIPO_TRAZOS.map(([color, trazo]) => (
            <path key={trazo} fill={color} stroke={color} d={trazo} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
