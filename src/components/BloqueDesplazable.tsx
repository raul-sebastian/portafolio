"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Esquemas y código que no caben a lo ancho (sobre todo en celular): se
// deslizan de lado. Si el bloque no cabe, muestra un aviso y un desvanecido
// a la derecha para que se note que hay más; desaparecen al llegar al final.
export function BloqueDesplazable({ children, aviso }: { children: ReactNode; aviso: string }) {
  const ref = useRef<HTMLPreElement>(null);
  const [desborda, setDesborda] = useState(false);
  const [alFinal, setAlFinal] = useState(false);

  useEffect(() => {
    const bloque = ref.current;
    if (!bloque) return;

    const medir = () => {
      setDesborda(bloque.scrollWidth > bloque.clientWidth + 1);
      setAlFinal(bloque.scrollLeft + bloque.clientWidth >= bloque.scrollWidth - 1);
    };

    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(bloque);
    bloque.addEventListener("scroll", medir, { passive: true });

    return () => {
      observador.disconnect();
      bloque.removeEventListener("scroll", medir);
    };
  }, []);

  const pista = desborda && !alFinal;

  return (
    <>
      <div className="relative">
        <pre
          ref={ref}
          tabIndex={desborda ? 0 : undefined}
          className="m-0 overflow-x-auto rounded-lg border border-borde bg-fondo px-4 py-3.5 font-mono text-[0.8125rem] leading-[1.7] text-[#c9d4e5] focus-visible:outline-2 focus-visible:outline-menta"
        >
          {children}
        </pre>
        {pista && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-px right-px w-10 rounded-r-lg bg-gradient-to-l from-fondo to-transparent"
          />
        )}
      </div>
      {desborda && (
        <p aria-hidden="true" className={`font-mono text-xs text-tenue ${pista ? "" : "invisible"}`}>
          {aviso}
        </p>
      )}
    </>
  );
}
