import type { SobreMi } from "./tipos";

// Página /sobre-mi/: mi historia, en primera persona y sin adornos.
// La imagen es el personaje de mi contenido digital; para cambiarlo, reemplaza el archivo
// o la ruta (el build comprueba que exista).
export const sobreMi: SobreMi = {
  saludo: "Hola, soy Raúl",
  titulo: "Todo empezó con un «Hola, mundo» en Java.",
  parrafos: [
    "Fue en la universidad, en las primeras clases de la carrera. Escribí unas líneas, las ejecuté y ahí estaban esas dos palabras en la pantalla. No sentí que hubiera encontrado mi pasión. Sentí algo más simple: que esto podía pagar mis cuentas. Elegí la computación porque era una carrera con futuro y bien pagada, y no voy a fingir otra cosa.",
    "Lo que no esperaba es que me fueran a gustar los problemas. En mis prácticas construí, como único programador, un expediente clínico para una clínica real, y lo que más disfruté no fue escribir código: fue resolver cada reto y ver cómo el sistema se iba armando, decisión por decisión. Quién puede abrir un expediente, qué pasa si alguien olvida cerrar sesión, cómo evitar que un documento firmado cambie. Cada respuesta era una decisión, y cada decisión, una pieza más.",
    "De Java pasé a lo que hoy uso todos los días: JavaScript, con TypeScript, y Python. Sigo siendo práctico: elijo qué aprender mirando hacia dónde va la industria.",
    "También tengo AtomicCurious, mi proyecto de contenido entretenido e inteligente: ciencia contada para que dé gusto aprenderla. Lo diseñé, lo programé y lo publiqué yo.",
    "Fuera del código juego ajedrez, que me enseñó a pensar varias jugadas adelante, justo lo que pide diseñar un sistema. Y me apasionan las finanzas personales: algún día serán mis propios productos.",
  ],
  ruta: [
    { nombre: "Full-Stack", estado: "hecho" },
    { nombre: "Backend", estado: "ahora" },
    { nombre: "Cloud computing", estado: "despues" },
    { nombre: "Sistemas distribuidos", estado: "despues" },
    { nombre: "Inteligencia artificial o ciberseguridad", estado: "despues" },
  ],
  cierre: "Busco un equipo del que pueda aprender mucho y al que pueda aportar desde el primer día. Si es el tuyo, hablemos.",
  imagen: {
    src: "/img/personaje.webp",
    alt: "Mi personaje: un pequeño robot blanco con audífonos y sudadera oscura.",
    ancho: 560,
    alto: 840,
  },
};
