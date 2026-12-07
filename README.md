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

## Tienda

Los productos viven en `src/content/tienda.ts`. Cada uno tiene un `estado`:

- **`borrador`**: solo se ve en `npm run dev` (en `/es/tienda/`), con un aviso arriba. Sus pendientes salen en `npm run revisar` como aviso, pero no frenan el build.
- **`disponible`**: se publica. Con al menos uno, «Tienda» aparece sola en el menú, el sitemap, los datos para buscadores y `llms.txt`.

Mientras no haya ninguno disponible, `/es/tienda/` existe pero no se enlaza ni se indexa.

El cobro lo hace Stripe: `compra` es un *Payment Link* (`https://buy.stripe.com/...`) y este sitio nunca toca datos de pago. El build no deja publicar un producto con enlace de prueba (`test_`), ni una promoción cuya fecha ya pasó: ese día quita `promocion` de `tienda.ts` y cambia el precio en Stripe al normal.

### Entrega después del pago

1. **Comprar** lleva al Payment Link de Stripe. Al pagar, Stripe regresa al comprador a `/es/tienda/gracias/?session_id=...`.
2. Esa página pregunta a `/api/compra` si el pago está hecho. Si lo está, muestra **Descargar**.
3. `/api/descarga` lo vuelve a comprobar con Stripe y, solo entonces, entrega el archivo desde un almacén **privado** (R2). El archivo nunca está en `public/`.

Las dos rutas `/api/` son Cloudflare Pages Functions (`functions/api/`); su lógica está en `src/servidor/entrega.ts`, con pruebas sin internet en `entrega.test.ts`. El enlace funciona `diasDescarga` días (30).

**Configurarlo** (una vez; las llaves nunca van en el código):

1. **Stripe** (cuenta a tu nombre, primero en *modo de prueba*):
   - Crea el producto y copia su id (`prod_...`) a `entrega.productoStripe` en `tienda.ts`.
   - Crea una **llave restringida** (Desarrolladores → Claves de API → Crear clave restringida) con permiso de **lectura** en *Checkout Sessions* y nada más.
   - Crea el **Payment Link** y en *Después del pago* elige redirigir a `https://<tu-sitio>/es/tienda/gracias/?session_id={CHECKOUT_SESSION_ID}`. Deja solo pago con tarjeta.
2. **Cloudflare**:
   - R2 → crea un bucket privado (p. ej. `tienda-archivos`) y sube el archivo con la ruta exacta de `entrega.archivo`.
   - Tu proyecto de Pages → Settings → Bindings → **R2 bucket** con el nombre `ARCHIVOS_TIENDA`.
   - Settings → Variables and Secrets → **secreto** `STRIPE_CLAVE_LECTURA` con la llave restringida. Usa la de prueba (`rk_test_...`) en *Preview* y la real (`rk_live_...`) en *Production*.
3. Prueba en la vista previa de una rama con la tarjeta de prueba `4242 4242 4242 4242`. Luego haz una compra real y reembólsala.

Si algo falla, los avisos salen en Cloudflare → tu proyecto → Functions → *Real-time logs* («Falta el secreto…», «no está el archivo…»).

### Aviso de privacidad y términos de venta

Viven en `src/content/legal.ts` (`/es/privacidad/` y `/es/terminos/`). En los textos, `{responsable}`, `{domicilio}`, `{correo}` y `{dias}` se rellenan solos. El aviso de privacidad está siempre en el pie; los términos aparecen (en el pie, junto a cada botón Comprar y en el sitemap) cuando hay tienda.

Para poner un producto a la venta, el build exige el nombre legal completo y un domicilio con código postal. Si cambias algo de fondo (otro proveedor, analítica, boletín), actualiza el texto y la fecha `actualizado`.

## Evidencias

Cada componente lleva una lista de evidencias de tres tipos:

```ts
{ tipo: "codigo", titulo: "Reglas de acceso", fuente: "src/lib/permisos.ts (extracto)", codigo: `...` }
{ tipo: "arbol", titulo: "Rutas", lineas: ["app/", "  (clinica)/pacientes/[id]"] }
{ tipo: "enlace", titulo: "Ver en GitHub", href: "https://github.com/..." }
```

Antes de pegar código del expediente clínico: quita nombres, datos de pacientes, URLs internas y cualquier secreto.

## Revisión automática

Cada pull request y cada cambio en `main` corre en GitHub Actions (`.github/workflows/revisar.yml`) lo mismo que haces a mano: `npm run revisar`, `npm run typecheck`, `npm run build` y `npm run probar`. Si algo falla, el PR muestra una cruz roja con el paso que falló.

## Pruebas en navegador

`npm run probar` corre primero las pruebas de la entrega de la tienda (`src/servidor/*.test.ts`, sin internet) y luego abre el sitio ya compilado (`out/`) en Chromium, en escritorio y en celular (Playwright):

- **Navegación** (`pruebas/navegacion.spec.ts`): cada página del sitemap carga sin errores en la consola, con una sola `h1` y sin desborde horizontal; el menú y los botones de la portada llevan a su sección; una dirección inexistente da 404; la portada cabe en una pantalla de escritorio.
- **Accesibilidad** (`pruebas/accesibilidad.spec.ts`): axe revisa cada página contra WCAG 2.2 AA (contraste, nombres de enlaces y botones, ARIA…).

Las páginas nuevas entran solas: se leen de `out/sitemap.xml`.

```bash
npx playwright install chromium   # una sola vez
npm run build && npm run probar
```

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
