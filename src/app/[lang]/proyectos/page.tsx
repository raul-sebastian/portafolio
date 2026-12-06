import type { Metadata } from "next";
import { Banda } from "@/components/Banda";
import { Etiqueta } from "@/components/Etiqueta";
import { titulo2 } from "@/components/estilos";
import { TarjetaProyecto } from "@/components/TarjetaProyecto";
import { perfil, proyectoDestacado, otrosProyectos } from "@/content";
import { imagenCompartir } from "@/content/compartir";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).paginaProyectos;
  const url = `/${idioma}/proyectos/`;
  return {
    title: t.titulo,
    description: t.ayuda,
    alternates: { canonical: url },
    openGraph: { type: "website", title: `${t.titulo} · ${perfil.nombre}`, description: t.ayuda, url, images: [imagenCompartir] },
  };
}

// Todos los proyectos, para reclutadores y para clientes. El principal va primero.
export default async function Proyectos({ params }: { params: Params }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma).paginaProyectos;
  const lista = [proyectoDestacado, ...otrosProyectos];

  return (
    <Banda tono="n0" className="flex flex-col gap-6 pb-20 pt-10 sm:pt-14">
      <Etiqueta>{t.eyebrow}</Etiqueta>
      <h1 className={titulo2}>{t.titulo}</h1>
      <p className="m-0 max-w-[58ch] text-[1.125rem] leading-relaxed text-suave">{t.ayuda}</p>
      <div className="mt-4 flex flex-col divide-y divide-borde border-t-2 border-texto">
        {lista.map((p) => (
          <TarjetaProyecto key={p.slug} p={p} idioma={idioma} />
        ))}
      </div>
    </Banda>
  );
}
