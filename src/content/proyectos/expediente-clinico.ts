import type { Proyecto } from "../tipos";

// Proyecto principal. Todo es anónimo: sin nombre de la clínica, logos,
// personas ni datos reales.
//
// Sin extractos de código: los derechos del código no están definidos por
// escrito, así que la evidencia son esquemas hechos para este portafolio y
// cifras del repositorio. Si la clínica autoriza publicar código, video o
// capturas de la copia de demostración, se agregan aquí.
export const expedienteClinico: Proyecto = {
  slug: "expediente-clinico",
  nombre: "Sistema web de expediente clínico",
  nombreCorto: "Expediente clínico",
  estado: "demo",
  destacado: true,
  resumen:
    "Aplicación web para que recepción y las áreas de una clínica privada compartan el expediente de cada paciente: visitas, historia clínica, recetas y documentos firmados, con control de acceso por rol y por área. La desarrollé como único programador durante mis prácticas profesionales. Todo lo que se muestra aquí usa datos ficticios.",
  periodo: "Agosto – diciembre 2026 · prácticas profesionales",
  rol: "Desarrollador único: levantamiento de requisitos con la dirección y el personal de las áreas, diseño, desarrollo y pruebas",
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Auth.js",
    "Tailwind CSS",
    "Zod",
    "GitHub Actions",
  ],
  // Cifras del repositorio al terminar las prácticas (las mismas del componente «datos»).
  cifras: [
    { valor: "5", etiqueta: "áreas clínicas" },
    { valor: "33", etiqueta: "modelos de datos" },
    { valor: "44", etiqueta: "migraciones" },
    { valor: "404", etiqueta: "pruebas automáticas" },
    { valor: "109", etiqueta: "pull requests" },
  ],
  destacados: [
    {
      texto: "Permisos por rol y por área, revisados en el servidor en cada página y cada acción.",
      componente: "autorizacion",
    },
    {
      texto: "Sesiones que caducan por inactividad y se invalidan al cambiar la contraseña.",
      componente: "autenticacion",
    },
    {
      texto: "Documentos firmados que ya no se editan y bitácoras que PostgreSQL protege contra cambios.",
      componente: "base-de-datos",
    },
  ],
  caso: {
    problema:
      "Cada área de la clínica trabaja con sus propios formatos y su propia hoja impresa. Hacía falta un expediente único: que recepción lo abriera al registrar la visita, que cada área lo completara con sus formatos y que cada persona viera solo lo que le corresponde.",
    responsabilidad:
      "Fui el único desarrollador. Levanté requisitos con la dirección y con el personal de las áreas (unas cuatro personas, porque el director también atiende medicina general y ultrasonido) para entender cómo trabajan las cinco áreas con formatos propios: medicina general, odontología, análisis clínicos, optometría y ultrasonido. Con eso diseñé el modelo de datos, programé el sistema completo y lo probé. Presenté el resultado a la dirección con un video demostrativo. Al terminar mis prácticas funciona en mi equipo con datos de prueba, pero todavía no se ha instalado en la clínica.",
    arquitectura: [
      {
        id: "interfaz",
        etiqueta: "Interfaz y rutas",
        tecnologia: "Next.js",
        responsabilidad:
          "Pantallas separadas por función: sala de espera y alta de pacientes para recepción, una bandeja de atenciones para cada profesional, la atención con sus documentos, laboratorio, solicitudes entre áreas y administración. Cada área imprime sus propias hojas.",
        decision:
          "Las páginas se arman en el servidor (Server Components) y los formularios guardan con Server Actions. Así los datos clínicos se consultan y se validan en el servidor, y el navegador solo recibe lo que esa persona tiene permiso de ver.",
        evidencia: [
          {
            tipo: "arbol",
            titulo: "Secciones por rol (esquema hecho para este portafolio)",
            lineas: [
              "Recepción",
              "├─ Sala de espera",
              "├─ Pacientes: alta, búsqueda y edición",
              "└─ Registro de la visita con motivo y signos vitales",
              "Profesional (solo en sus áreas)",
              "├─ Mi bandeja: en espera, en atención, finalizadas",
              "├─ Atención: historia clínica, nota, receta y formatos del área",
              "├─ Hojas para imprimir con la marca de su área",
              "└─ Solicitudes a otras áreas",
              "Análisis clínicos",
              "└─ Estudios, captura de resultados y reportes",
              "Administración",
              "└─ Cuentas, bitácoras de acceso y de consultas, pacientes duplicados",
            ],
          },
        ],
      },
      {
        id: "autenticacion",
        etiqueta: "Autenticación",
        tecnologia: "Auth.js",
        responsabilidad: "Identifica al personal antes de mostrar cualquier pantalla clínica.",
        decision:
          "Auth.js con usuario y contraseña (guardada con bcrypt) y la sesión en una cookie cifrada que el navegador no puede leer desde JavaScript. La sesión se cierra tras 30 minutos sin actividad, y cada cuenta tiene una versión de sesión: al cambiar la contraseña o desactivar la cuenta, las sesiones abiertas dejan de valer. Tras varios intentos fallidos se bloquea temporalmente la cuenta o la IP.",
        evidencia: [
          {
            tipo: "arbol",
            titulo: "Inicio de sesión, paso a paso (esquema)",
            lineas: [
              "1. Usuario y contraseña → se validan en el servidor",
              "2. ¿Demasiados intentos fallidos del usuario o de la IP? → bloqueo temporal",
              "3. Contraseña correcta → cookie de sesión cifrada",
              "4. En cada petición: ¿cuenta activa y versión de sesión vigente?",
              "5. 30 minutos sin actividad → pantalla bloqueada y fin de la sesión",
              "6. Cada intento, correcto o no, queda en la bitácora de accesos",
            ],
          },
        ],
      },
      {
        id: "autorizacion",
        etiqueta: "Control de acceso",
        tecnologia: "Roles y áreas",
        responsabilidad: "Decide qué puede ver y modificar cada persona según su rol y su área clínica.",
        decision:
          "Las reglas viven en el servidor, en funciones que cada página y cada acción llaman antes de leer o escribir: qué rol tiene la persona y si la atención pertenece a una de sus áreas. Ocultar un botón no basta: si alguien llama a una acción directamente, el servidor vuelve a revisar el permiso. Además, cada vez que alguien abre el expediente de un paciente queda registrado quién lo vio y cuándo.",
        evidencia: [
          {
            tipo: "arbol",
            titulo: "Quién ve qué (esquema simplificado)",
            lineas: [
              "Recepción       → datos generales, visitas, motivo y signos",
              "                  (no ve documentos clínicos)",
              "Profesional     → atiende y firma solo en sus áreas;",
              "                  consulta lo firmado por otras áreas",
              "                  (de las áreas confidenciales solo ve que hubo atención)",
              "Administración  → cuentas, accesos y bitácoras",
              "                  (no ve contenido clínico)",
              "Cada consulta   → queda en una bitácora que el sistema no permite modificar ni borrar",
            ],
          },
        ],
      },
      {
        id: "datos",
        etiqueta: "Acceso a datos",
        tecnologia: "Prisma",
        responsabilidad: "Todas las lecturas y escrituras a la base de datos pasan por Prisma.",
        decision:
          "Prisma genera los tipos de TypeScript a partir del esquema y guarda cada cambio de la base como una migración versionada, así que un cambio en la base se revisa en el pull request como cualquier otro código. Donde el ORM no alcanza, como bloquear una fila para que recepción y el médico no guarden uno encima del otro o generar folios consecutivos, uso SQL dentro de transacciones.",
        evidencia: [
          {
            tipo: "arbol",
            titulo: "Cifras del repositorio al terminar las prácticas",
            lineas: [
              "33   modelos en el esquema",
              "44   migraciones versionadas",
              "109  pull requests fusionados",
              "404  pruebas automáticas",
            ],
          },
        ],
      },
      {
        id: "base-de-datos",
        etiqueta: "Modelo relacional",
        tecnologia: "PostgreSQL",
        responsabilidad: "Guarda pacientes, personal, áreas clínicas y expedientes, con sus relaciones.",
        decision:
          "El expediente es del paciente, no del área: recepción registra la visita y la canaliza a una o más áreas, y cada área trabaja en su propia atención con sus documentos. Así todas comparten el mismo historial sin mezclar sus formatos. Al firmarse, un documento guarda una copia de su contenido y el sistema ya no permite editarlo. Las bitácoras y las solicitudes entre áreas tienen triggers de PostgreSQL que rechazan cambios y borrados.",
        evidencia: [
          {
            tipo: "arbol",
            titulo: "Modelo simplificado (esquema)",
            lineas: [
              "Paciente",
              "└─ Visita (recepción: motivo y signos vitales)",
              "   └─ Atención por área (en espera → en atención → finalizada)",
              "      ├─ Historia clínica, nota, receta y formatos del área",
              "      │  └─ al firmar: copia del documento, ya no editable",
              "      └─ Solicitudes a otras áreas",
              "Bitácoras: accesos, consultas de expedientes y administración",
            ],
          },
        ],
      },
    ],
    retos: [
      {
        titulo: "Cada área imprime sus propias hojas",
        detalle:
          "Cada área tiene su logo, sus datos de contacto, sus redes sociales y su propio formato de hoja. En lugar de repetir eso en cada pantalla, separé la marca de cada área en un catálogo central y los formatos en plantillas por área. Una sola vista de impresión arma la hoja con la marca que corresponde, así que cambiar los datos de un área es editar el catálogo, no las pantallas.",
      },
      {
        titulo: "Que cada quien vea solo lo que le toca",
        detalle:
          "Es la parte más importante del sistema: un expediente clínico no puede estar abierto a todo el personal. Las reglas se revisan en el servidor en cada página y en cada acción, por rol y por área. El inicio de sesión limita los intentos fallidos, y cada consulta a un expediente queda registrada en una bitácora que el sistema no permite alterar.",
      },
    ],
    pruebas:
      "404 pruebas automáticas con el ejecutor de pruebas de Node para las reglas del sistema: permisos, recetas, plantillas, laboratorio y recepción. Además, scripts que recorren flujos completos y permisos contra una base de datos de desarrollo. En cada pull request, GitHub Actions corre lint, pruebas, build y revisión de tipos. Todavía no hay pruebas con el personal, porque el sistema no se ha instalado en la clínica: lo probé yo con datos ficticios.",
    aprendizajes: [
      "Empezar antes las entrevistas con cada área. Tardé en hacerlas por inseguridad, y eso retrasó tener claros los formatos que cada una necesitaba.",
      "Comunicarme más seguido con el cliente: mostrar avances pequeños a la dirección y acordar prioridades con frecuencia, en lugar de esperar a tener algo terminado.",
    ],
  },
};
