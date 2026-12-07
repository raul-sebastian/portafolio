import { pendiente } from "./pendiente";
import type { Tienda } from "./tipos";

// Página /tienda/: productos digitales. El diseño está en src/app/[lang]/tienda/.
// Un producto en «borrador» solo se ve en `npm run dev`. Al cambiarlo a «disponible»,
// la tienda aparece sola en el menú, el sitemap y los datos para buscadores.
export const tienda: Tienda = {
  titulo: "Herramientas que construyo para que las uses tú.",
  bajada: "Productos digitales que diseño y programo yo. Pagas una vez y son tuyos.",
  notaPrecio: "Precio final en pesos mexicanos. Pago único con tarjeta, seguro con Stripe.",
  vacia: "Todavía no hay productos a la venta. El primero está en camino.",
  diasDescarga: 30,
  productos: [
    {
      slug: "sistema-finanzas-personales",
      estado: "borrador",
      nombre: "Sistema de Finanzas Personales",
      frase: "Tu dinero en un solo Excel: cuánto tienes, cuánto debes y cuánto te falta para tus metas.",
      descripcion: [
        "Registras cada ingreso y cada gasto una sola vez, y el sistema hace el resto: lo clasifica, lo descuenta de tu presupuesto, lo asigna a tus fondos y actualiza tu dashboard.",
        "Está hecho para México: meses sin intereses, fechas de corte y de pago de tus tarjetas, CETES, AFORE y PPR. Lo construí para mis propias finanzas.",
      ],
      para: [
        "Quien quiere saber a dónde se va su dinero cada mes.",
        "Quien paga con tarjeta de crédito y a meses sin intereses, y no quiere pagar intereses.",
        "Quien está armando su fondo de emergencia o empezando a invertir.",
        "Freelancers que quieren separar sus clientes y proyectos de sus gastos personales.",
      ],
      incluye: [
        "Dashboard del mes: liquidez, ingresos, gastos, patrimonio neto y deuda de tarjetas, con filtros por mes, año, ámbito y cuenta.",
        "Registro único de movimientos, con clasificación automática por concepto y detección de duplicados.",
        "Presupuesto mensual por categoría y compromisos fijos: renta, servicios y suscripciones.",
        "Fondos y metas por etapas: primero emergencia, luego independencia y después formación, con asignación automática.",
        "Tarjetas de crédito: fecha de corte, fecha de pago, pago para no generar intereses y compras a meses sin intereses.",
        "Inversiones: aportaciones, valor actual y rendimiento de CETES, bonos, ETF, FIBRAs, AFORE, PPR y más.",
        "Rentabilidad por cliente y proyecto, para freelancers.",
        "Alertas: movimientos incompletos, duplicados, sobregiros y reservas sin cobertura.",
        pendiente("Confirma cuando exista la hoja «Empieza aquí» con la guía paso a paso"),
      ],
      formato: "Archivo de Excel (.xlsx)",
      requisitos: pendiente("Versiones de Excel en las que lo probaste (p. ej. Microsoft 365 y Excel 2021, Windows y Mac)"),
      precio: 299,
      promocion: { precio: 199, hasta: "2027-01-15" },
      compra: pendiente("Payment Link de Stripe, de la cuenta nueva a tu nombre (no la de AtomicCurious)"),
      entrega: {
        productoStripe: pendiente("Id del producto en Stripe (prod_...): Catálogo de productos → el producto → arriba a la derecha"),
        archivo: "finanzas/sistema-finanzas-personales-v1.xlsx",
        nombreDescarga: "Sistema-de-Finanzas-Personales.xlsx",
      },
      reembolso: {
        dias: 14,
        condiciones: "Si en los primeros 14 días el sistema no te sirve, escríbeme y te devuelvo tu dinero completo.",
      },
      licencia: "Para tu uso personal y el de tu hogar. No se permite revender ni compartir el archivo.",
      aviso: "Es una herramienta para organizar tus finanzas, no asesoría financiera ni fiscal. Las decisiones sobre tu dinero son tuyas.",
      preguntas: [
        {
          pregunta: "¿Cómo lo recibo?",
          respuesta:
            "Al terminar el pago, Stripe te regresa a una página de este sitio donde lo descargas. El enlace funciona 30 días y el recibo te llega por correo. Si pierdes el archivo, escríbeme con el correo con el que pagaste.",
        },
        {
          pregunta: "¿Necesito saber mucho de Excel?",
          respuesta: "No. Capturas tus movimientos en una sola hoja; las cuentas, el presupuesto y el dashboard los calculan las fórmulas.",
        },
        {
          pregunta: "¿Funciona en Google Sheets o en el celular?",
          respuesta: "Por ahora no: está hecho para Excel en computadora.",
        },
        {
          pregunta: "¿Mis datos se envían a algún lado?",
          respuesta: "No. El archivo vive en tu computadora y no se conecta a internet: nadie más ve tu información, tampoco yo.",
        },
        {
          pregunta: "¿Me das factura?",
          respuesta: pendiente("Respuesta después de hablar con tu contador"),
        },
      ],
    },
  ],
};
