# Portafolio · Raúl Sebastián

Sitio personal estático hecho con Next.js, TypeScript y Tailwind CSS. Se publica en Cloudflare Pages, sin servidor ni base de datos.

La idea central: **cada afirmación técnica apunta a su evidencia.** El proyecto principal se explora por componentes (responsabilidad, decisión técnica y evidencia), y cada habilidad enlaza al componente donde se usó. El build lo comprueba.

## Arrancar

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev          # http://localhost:3000/es/
```

## Dónde está cada cosa

```
src/content/          ← lo único que editas para cambiar textos
  perfil.ts           nombre, rol, resumen, contacto, CV
  habilidades.ts      tecnologías por grupo y dónde se usó cada una
  proyectos/
    index.ts          lista y orden de los proyectos
    expediente-clinico.ts
    atomiccurious.ts
    _plantilla.ts     punto de partida para uno nuevo
src/components/       piezas de la interfaz
src/app/[lang]/       páginas: inicio y caso de estudio
src/i18n/             idiomas y textos fijos de la interfaz
public/cv/            tu CV en PDF
```

## Datos pendientes

Lo que aún no tiene dato real está marcado con `pendiente("...")`. En `npm run dev` se ve como un aviso naranja, y `npm run build` **se niega a publicar** mientras quede alguno. Para ver la lista:

```bash
npm run revisar
```

Así no se puede publicar nada inventado por accidente. Para una vista previa privada con pendientes: `PERMITIR_PENDIENTES=1 npm run build`.

## Añadir un proyecto

1. `cp src/content/proyectos/_plantilla.ts src/content/proyectos/mi-proyecto.ts`
2. Cambia `slug`, el nombre de la constante y rellena los campos.
3. Agrégalo a la lista de `src/content/proyectos/index.ts`.
4. Opcional: en `habilidades.ts`, agrega el proyecto a los `usos` de las tecnologías que usaste.
5. `npm run revisar` y después `npm run dev` para verlo.

Sin `caso`, el proyecto aparece como tarjeta en «Otros proyectos». Con `caso`, obtiene su propia página en `/es/proyectos/<slug>/`.

## Evidencias

Cada componente lleva una lista de evidencias de tres tipos:

```ts
{ tipo: "codigo", titulo: "Reglas de acceso", fuente: "src/lib/permisos.ts (extracto)", codigo: `...` }
{ tipo: "arbol", titulo: "Rutas", lineas: ["app/", "  (clinica)/pacientes/[id]"] }
{ tipo: "enlace", titulo: "Ver en GitHub", href: "https://github.com/..." }
```

Antes de pegar código del expediente clínico: quita nombres, datos de pacientes, URLs internas y cualquier secreto.

## Revisión automática

Cada pull request y cada cambio en `main` corre en GitHub Actions (`.github/workflows/revisar.yml`) lo mismo que haces a mano: `npm run revisar`, `npm run typecheck` y `npm run build`. Si algo falla, el PR muestra una cruz roja con el paso que falló.

## Publicar en Cloudflare Pages

1. Sube este repositorio a GitHub.
2. En Cloudflare: Workers & Pages → Create → Pages → conecta el repositorio.
3. Configuración de build:
   - Framework preset: `Next.js (Static HTML Export)`
   - Build command: `npm run build`
   - Build output directory: `out`
   - Variable de entorno: `NODE_VERSION` = `22`
4. Cuando tengas dominio, agrégalo en Custom domains y actualiza `sitio` en `perfil.ts`.

`public/_redirects` manda `/` a `/es/` y `public/_headers` añade cabeceras de seguridad.

## Inglés

Las rutas ya están preparadas (`/es/`, `/en/`). Para publicar en inglés:

1. Añade `"en"` a `idiomasPublicados` en `src/i18n/config.ts`.
2. Cambia cada texto de `"..."` a `{ es: "...", en: "..." }`. El build te dirá cuáles faltan.
