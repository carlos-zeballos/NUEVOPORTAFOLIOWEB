/** WhatsApp assistants: comparison table, maintenance plans and provider costs. Prices in soles. */
type Five = [string, string, string, string, string];

const all: Five = ["✓", "✓", "✓", "✓", "✓"];
const quotes: Five = ["—", "✓", "—", "—", "✓"];
const bookings: Five = ["—", "—", "✓", "—", "✓"];
const orders: Five = ["—", "—", "—", "✓", "✓"];

export const assistantComparisonGroups: { category: string; rows: { feature: string; values: Five }[] }[] = [
  {
    category: "En todos los asistentes",
    rows: [
      { feature: "Base de datos hecha para tu negocio", values: all },
      { feature: "Responde preguntas las 24 horas", values: all },
      { feature: "Te avisa por Telegram y te pasa el chat", values: all },
    ],
  },
  {
    category: "Para vender con cotización",
    rows: [
      { feature: "Conoce al interesado y le cotiza", values: quotes },
      { feature: "Guarda los interesados en una hoja de Google", values: quotes },
    ],
  },
  {
    category: "Para atender con cita",
    rows: [
      { feature: "Agenda, cambia y cancela citas", values: bookings },
      { feature: "Envía un recordatorio por cita", values: bookings },
      { feature: "Panel de citas con Google Calendar", values: bookings },
    ],
  },
  {
    category: "Para vender productos",
    rows: [
      { feature: "Muestra tu catálogo y arma el pedido", values: orders },
      { feature: "Suma el total y el delivery por zona", values: orders },
      { feature: "Panel de pedidos en vivo, con estados", values: orders },
      { feature: "Cambias precios y ocultas agotados", values: orders },
      { feature: "Registro de pedidos y ventas por día", values: orders },
      { feature: "Pagos verificados y descarga a Excel", values: orders },
    ],
  },
  {
    category: "Límites y entrega",
    rows: [
      { feature: "Preguntas que responde", values: ["Hasta 20", "Hasta 35", "Hasta 45", "Hasta 70", "Hasta 100"] },
      { feature: "Productos o servicios", values: ["Hasta 20", "Hasta 40", "Hasta 30", "Hasta 100", "Hasta 150"] },
      { feature: "Personas que reciben alertas", values: ["1", "1", "1", "2", "3"] },
      { feature: "Rondas de cambios antes de activar", values: ["1", "1", "1", "2", "3"] },
      { feature: "Capacitación", values: ["30 min", "1 hora", "1 hora", "1 h 30 min", "2 horas"] },
      { feature: "Entrega en días hábiles", values: ["10", "15", "15", "20", "30"] },
    ],
  },
  {
    category: "Mantenimiento opcional · 2 revisiones al mes",
    rows: [
      { feature: "Trimestral, 3 meses", values: ["S/300", "S/300", "S/300", "S/600", "S/600"] },
      { feature: "Semestral, 6 meses", values: ["S/540", "S/540", "S/540", "S/1,080", "S/1,080"] },
      { feature: "Anual, 12 meses", values: ["S/1,000", "S/1,000", "S/1,000", "S/2,000", "S/2,000"] },
      { feature: "Cambios en cada revisión", values: ["Hasta 10", "Hasta 10", "Hasta 10", "Hasta 20", "Hasta 20"] },
    ],
  },
];

export const assistantComparisonNotes = [
  { title: "Todos incluyen", detail: "1 número de WhatsApp, 1 local y 30 días de garantía por fallas." },
  { title: "Límites por asistente", detail: "Comercial pide hasta 5 datos por interesado, Reservas tiene 1 agenda y Pedidos hasta 5 zonas de delivery. Completo incluye los tres." },
  { title: "Plazo de entrega", detail: "Empieza cuando recibimos el 50%, toda tu información y la aprobación de Meta." },
];

export const assistantMaintenance = {
  plans: [
    { term: "Trimestral", months: "3 meses", basic: { total: "S/300", detail: "S/100 al mes" }, full: { total: "S/600", detail: "S/200 al mes" } },
    { term: "Semestral", months: "6 meses", basic: { total: "S/540", detail: "S/90 al mes · ahorras S/60" }, full: { total: "S/1,080", detail: "S/180 al mes · ahorras S/120" } },
    { term: "Anual", months: "12 meses", basic: { total: "S/1,000", detail: "S/83 al mes · ahorras S/200" }, full: { total: "S/2,000", detail: "S/167 al mes · ahorras S/400" } },
  ],
  monthly: [
    "Comprobamos que WhatsApp, la IA y tu agenda o panel sigan conectados.",
    "Corregimos fallas: hasta 1 hora al mes en Informativo, Comercial y Reservas, y hasta 2 horas en Pedidos y Completo.",
    "Verificamos que exista una copia de respaldo de tus datos.",
    "Te avisamos si vemos un cambio de Meta u otro proveedor que afecte a tu asistente.",
    "Te atendemos por WhatsApp en días hábiles.",
  ],
  review: [
    "Actualizamos precios, productos, horarios, promociones y respuestas: hasta 10 cambios en Informativo, Comercial y Reservas, y hasta 20 en Pedidos y Completo.",
    "Revisamos las preguntas que el asistente no supo responder y te proponemos respuestas.",
    "Revisamos por qué pasó chats a una persona, para mejorar lo que se pueda.",
    "Probamos las respuestas después de cada cambio.",
    "Te enviamos un resumen corto de lo que actualizamos.",
  ],
  conditions: "Un cambio es un dato que nos pides actualizar: por ejemplo, un precio, un producto nuevo o el horario del domingo. Nos envías la lista por WhatsApp. El plan se paga por adelantado, empieza al terminar la garantía de 30 días y no se renueva solo. Lo que no uses en el mes no se acumula. Si cancelas antes, te devolvemos lo pagado menos los meses usados, contados a S/100 o S/200 cada uno según tu asistente. No incluye Meta, IA, servidor, funciones nuevas ni ampliar los límites de tu asistente.",
};

export const providerCosts = {
  rows: [
    { volume: "300", daily: "10 al día", total: "S/130 – 160" },
    { volume: "600", daily: "20 al día", total: "S/310 – 350" },
    { volume: "1,500", daily: "50 al día", total: "S/865 – 930" },
  ],
  note: "Incluye WhatsApp, IA y servidor. Estimado de diciembre de 2026 con 6 respuestas por conversación, sin impuestos de los proveedores ni recordatorios de citas. Supone pagar el servidor por adelantado a largo plazo. Las tarifas de Meta y de los demás proveedores pueden cambiar con el tiempo.",
};
