import type { Legal } from "./tipos";

// Aviso de privacidad (/privacidad/) y términos de venta (/terminos/).
// BORRADOR: conviene que lo revise alguien que sepa de leyes antes de vender.
// En los textos, {responsable}, {domicilio}, {correo} y {dias} se rellenan solos.
export const legal: Legal = {
  responsable: "Raúl Sebastián García Leyva",
  domicilio: "Estado de México, México",
  actualizado: "2026-12-07",
  privacidad: {
    titulo: "Aviso de privacidad",
    intro:
      "Este aviso explica qué datos personales recibo cuando me escribes o compras algo en este sitio, para qué los uso, con quién los comparto y cómo ejerces tus derechos. Está en primera persona porque soy una persona física, no una empresa.",
    secciones: [
      {
        titulo: "Quién es el responsable",
        parrafos: [
          "{responsable}, con domicilio en {domicilio}, es el responsable de tus datos personales. Para cualquier tema de privacidad, escríbeme a {correo}.",
        ],
      },
      {
        titulo: "Qué datos recibo",
        parrafos: [
          "Si me escribes: tu nombre, tu correo y lo que decidas contarme en el mensaje.",
          "Si compras en la tienda: tu nombre, tu correo, tu país y los datos de la compra (producto, fecha e importe), que Stripe me comparte para entregarte lo que compraste. Los datos de tu tarjeta los recibe y procesa directamente Stripe: yo nunca los veo ni los guardo.",
          "No te pido datos personales sensibles, como los de salud, creencias u origen. Te pido que no los incluyas en tus mensajes.",
        ],
      },
      {
        titulo: "Para qué los uso",
        parrafos: [
          "Para responder tus mensajes; preparar y dar seguimiento a una propuesta si me pides un proyecto; cobrar y entregarte lo que compres; darte soporte; atender la garantía y los reembolsos, y cumplir mis obligaciones fiscales.",
          "No uso tus datos para publicidad ni te envío correos promocionales. Si algún día quisiera hacerlo, te pediré permiso antes y podrás negarte o darte de baja cuando quieras.",
        ],
      },
      {
        titulo: "Con quién los comparto",
        parrafos: [
          "No vendo tus datos personales. Los comparto solo con los proveedores que necesito para operar, cada uno con su propio aviso de privacidad: Stripe, que cobra los pagos; Cloudflare, que aloja este sitio y entrega los archivos, y Google, porque mi correo es de Gmail.",
          "Estos proveedores pueden tratar los datos fuera de México, por ejemplo en Estados Unidos. Compartirlos es necesario para atender tu mensaje o tu compra.",
          "También entregaría datos a una autoridad si una ley me obliga a hacerlo.",
        ],
      },
      {
        titulo: "Cookies y rastreo",
        parrafos: [
          "Este sitio no usa cookies, analítica ni herramientas de rastreo. Cloudflare, que lo aloja, trata datos técnicos de cada visita (como la dirección IP) para que el sitio funcione y para protegerlo de ataques. En su página de pago, Stripe usa sus propias cookies, conforme a su aviso de privacidad.",
        ],
      },
      {
        titulo: "Cuánto tiempo los guardo",
        parrafos: [
          "Los mensajes, mientras dure la conversación o el proyecto, y después solo lo necesario. Los datos de las compras, el tiempo que piden las leyes fiscales (normalmente cinco años). Después los borro.",
        ],
      },
      {
        titulo: "Tus derechos",
        parrafos: [
          "Puedes pedirme acceso a tus datos, que los corrija o los elimine, u oponerte a que los use (los llamados derechos ARCO). También puedes revocar tu consentimiento o pedirme que limite su uso.",
          "Escríbeme a {correo} desde el correo con el que me contactaste o compraste, y dime qué quieres hacer y con qué datos. Te respondo dentro del plazo que marca la ley (20 días hábiles). Si no quedas conforme, puedes acudir a la autoridad de protección de datos personales.",
        ],
      },
      {
        titulo: "Menores de edad",
        parrafos: ["La tienda es para mayores de 18 años. Si eres menor y quieres comprar o contratar algo, pide a tu madre, padre o tutor que me escriba."],
      },
      {
        titulo: "Cambios a este aviso",
        parrafos: [
          "Si cambio este aviso, publicaré aquí la versión nueva con su fecha. Si el cambio afecta una compra que ya hiciste, te avisaré por correo.",
        ],
      },
    ],
  },
  terminos: {
    titulo: "Términos de venta",
    intro: "Estos términos aplican a lo que compras en la tienda de este sitio. Son cortos a propósito: si algo no queda claro, escríbeme antes de comprar.",
    secciones: [
      {
        titulo: "Quién vende",
        parrafos: ["{responsable}, persona física con domicilio en {domicilio}. Contacto: {correo}."],
      },
      {
        titulo: "Qué compras",
        parrafos: [
          "Productos digitales: archivos que descargas después de pagar. La página de cada producto dice qué incluye, en qué formato viene y qué necesitas para usarlo (por ejemplo, la versión de Excel). Revísala antes de comprar.",
        ],
      },
      {
        titulo: "Precio y pago",
        parrafos: [
          "Los precios están en pesos mexicanos y son el precio final que pagas. El cobro lo hace Stripe, con tarjeta. Si hay un precio de lanzamiento, la página del producto dice hasta qué fecha vale.",
        ],
      },
      {
        titulo: "Entrega",
        parrafos: [
          "Cuando Stripe confirma tu pago, te lleva a una página de este sitio donde descargas tu archivo. El enlace funciona {dias} días. Si no puedes descargarlo, escríbeme desde el correo con el que pagaste y te lo hago llegar.",
        ],
      },
      {
        titulo: "Garantía y reembolsos",
        parrafos: [
          "Cada producto tiene una garantía, indicada en su página. Si dentro de ese plazo el producto no te sirve, escríbeme y te devuelvo tu dinero completo, al mismo medio de pago.",
          "Si encuentras un defecto en el archivo, te lo corrijo y te envío la versión corregida, o te devuelvo tu dinero. Nada de esto limita los derechos que te da la Ley Federal de Protección al Consumidor.",
        ],
      },
      {
        titulo: "Licencia",
        parrafos: [
          "Compras una licencia para tu uso personal y el de tu hogar. No puedes revender, regalar, compartir ni publicar el archivo, ni partes de él. Los derechos de autor siguen siendo míos.",
        ],
      },
      {
        titulo: "No es asesoría",
        parrafos: ["Mis productos son herramientas para organizarte. No son asesoría financiera, fiscal ni legal: las decisiones que tomes con ellos son tuyas."],
      },
      {
        titulo: "Responsabilidad",
        parrafos: [
          "Hago lo razonable para que cada producto funcione como lo describo. Si no es así, la solución es la garantía: corregirlo o devolverte tu dinero. No respondo por pérdidas que vengan de decisiones que tomes usando el producto, salvo en lo que la ley no permita excluir.",
        ],
      },
      {
        titulo: "Dudas y quejas",
        parrafos: [
          "Escríbeme primero: casi todo se resuelve por correo. Si no quedas conforme, puedes acudir a la Procuraduría Federal del Consumidor (Profeco).",
        ],
      },
      {
        titulo: "Cambios y ley aplicable",
        parrafos: [
          "Si cambio estos términos, publicaré aquí la versión nueva con su fecha. A cada compra le aplican los términos vigentes el día en que la hiciste. Estos términos se rigen por las leyes de México.",
        ],
      },
    ],
  },
};
