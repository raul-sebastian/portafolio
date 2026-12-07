/** Inserta datos schema.org (JSON-LD). Se escapa «<» para que el texto nunca cierre la etiqueta script. */
export function DatosEstructurados({ datos }: { datos: object }) {
  return (
    <script
      type="application/ld+json"
      // El contenido es JSON generado en el servidor a partir de src/content, no HTML de terceros.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
