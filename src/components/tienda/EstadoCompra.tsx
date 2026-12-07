"use client";

import { useEffect, useState } from "react";

type Estado = "comprobando" | "pagado" | "pendiente" | "vencido" | "no-encontrado" | "invalido" | "error";

export interface TextosCompra {
  comprobando: string;
  pagado: string;
  descargar: string;
  dura: string;
  pendiente: string;
  vencido: string;
  noEncontrado: string;
  error: string;
}

/**
 * Lee el session_id que Stripe pone en la dirección, pregunta a /api/compra si está pagado
 * y, si lo está, muestra el botón que descarga desde /api/descarga (que vuelve a comprobarlo).
 * `productos` traduce el slug que devuelve la API al nombre que se muestra.
 */
export function EstadoCompra({ textos, productos }: { textos: TextosCompra; productos: Record<string, string> }) {
  const [estado, setEstado] = useState<Estado>("comprobando");
  const [sesion, setSesion] = useState("");
  const [producto, setProducto] = useState("");

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("session_id") ?? "";
    setSesion(id);
    if (!id) {
      setEstado("no-encontrado");
      return;
    }
    fetch(`/api/compra?session_id=${encodeURIComponent(id)}`)
      .then((r) => r.json() as Promise<{ estado?: Estado; producto?: string }>)
      .then((datos) => {
        setEstado(datos.estado && datos.estado !== "comprobando" ? datos.estado : "error");
        setProducto(datos.producto ?? "");
      })
      .catch(() => setEstado("error"));
  }, []);

  const mensajes: Record<Exclude<Estado, "pagado">, string> = {
    comprobando: textos.comprobando,
    pendiente: textos.pendiente,
    vencido: textos.vencido,
    "no-encontrado": textos.noEncontrado,
    invalido: textos.noEncontrado,
    error: textos.error,
  };

  return (
    // Región viva: el lector de pantalla anuncia cuando termina la comprobación.
    <div role="status" aria-live="polite" className="flex flex-col gap-6 border-t-2 border-texto pt-6">
      {estado === "pagado" ? (
        <>
          <p className="m-0 text-[1.25rem] font-semibold">{textos.pagado}</p>
          {productos[producto] && <p className="m-0 text-[1.0625rem] text-suave">{productos[producto]}</p>}
          <a
            href={`/api/descarga?session_id=${encodeURIComponent(sesion)}`}
            className="inline-flex min-h-12 items-center gap-2 self-start bg-accion px-8 font-semibold text-sobre-accion transition-colors hover:bg-accion-hover"
          >
            {textos.descargar}
            <span aria-hidden="true">↓</span>
          </a>
          <p className="m-0 max-w-[52ch] text-[0.9375rem] text-tenue">{textos.dura}</p>
        </>
      ) : (
        <p className={`m-0 max-w-[52ch] text-[1.125rem] ${estado === "comprobando" ? "text-suave" : ""}`}>{mensajes[estado]}</p>
      )}
    </div>
  );
}
