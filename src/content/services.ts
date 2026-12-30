import type { DeviceKind } from "../components/ui/case-device";
import { profileImages } from "./profile";

export type ServiceExample = {
  brand: string;
  name: string;
  descriptor: string;
  description: string;
  tags: string[];
  image: string;
  host: string;
  link: string | null;
  device: DeviceKind;
};

export type ServicePlan = {
  name: string;
  /** Price range in soles (S/). Without `max` it reads "Desde". */
  min: number;
  max?: number;
  summary: string;
  features: string[];
  featured?: boolean;
};

export type Service = {
  slug: string;
  title: string;
  /** Italic green half of the big title. */
  accent: string;
  /** One-liner used in the home list. */
  summary: string;
  /** Image previewed when hovering the service in the home list. */
  cover: string;
  /** Lowest plan price; derived from `plans`. */
  priceFrom: number;
  delivery: string;
  /** Replaces the "en Perú" page title. */
  metaTitle?: string;
  /** Replaces the description built from the plan names. */
  metaDescription?: string;
  /** Replaces "Cotizar este plan" on the plan cards. */
  ctaLabel?: string;
  about: string;
  /** Example shown in the "Cuéntanos qué necesitas" field. */
  hint: string;
  /** What every plan includes. */
  includes: string[];
  plans: ServicePlan[];
  /** Replaces the sentence next to "Planes y precios". */
  plansLead?: string;
  /** Costs that are quoted apart from the plans. */
  extras: string[];
  factors: { title: string; detail: string }[];
  /** City targeted by local search, on top of the whole country. */
  city?: string;
  faqs?: { question: string; answer: string }[];
  examples: ServiceExample[];
};

const cover = (name: string) => new URL(`../public/Assets/escenas/${name}.webp`, import.meta.url).href;

const examples = {
  mirasol: { brand: "Grupo Michell", name: "Mirasol", descriptor: "Plataforma web", description: "Experiencia web para la marca de hilados de Grupo Michell: narrativa visual, catálogo y navegación inmersiva.", tags: ["#Plataforma", "#Experiencia"], image: profileImages.mirasol, host: "mirasol.com.pe", link: "https://mirasol.com.pe/intro", device: "laptop" },
  globalVertical: { brand: "Global Vertical", name: "Global Vertical", descriptor: "Web corporativa", description: "Web corporativa para una constructora especializada en trabajos en altura, enfocada en generar confianza y solicitudes de cotización.", tags: ["#Corporativa", "#SEO"], image: profileImages.globalVertical, host: "gvertical.com", link: "https://gvertical.com/", device: "laptop" },
  kuroSushi: { brand: "Kuro", name: "Kuro Sushi", descriptor: "Carta y pedidos", description: "Web del restaurante con carta digital y pedidos directos, sin depender de aplicaciones de terceros.", tags: ["#Pedidos", "#Restaurante"], image: profileImages.kuroSushi, host: "kurosushifusion.com", link: "https://kurosushifusion.com/", device: "laptop" },
  kuroNakama: { brand: "Kuro", name: "Kuro Nakama", descriptor: "App de fidelización", description: "Aplicación de puntos y recompensas para clientes frecuentes, con registro, canje y panel de administración.", tags: ["#Fidelización", "#Panel admin"], image: profileImages.kuroNakama, host: "kuronakama.com", link: "https://kuronakama.com/", device: "laptop" },
  mfh: { brand: "Grupo Michell", name: "MFH Knits", descriptor: "Sistema B2B", description: "Sistema B2B que automatiza la gestión de pedidos y procesos internos entre la empresa y sus clientes corporativos.", tags: ["#Automatización", "#Backend propio"], image: profileImages.mfh, host: "mfhknits.com", link: null, device: "laptop" },
  arteMichell: { brand: "Grupo Michell", name: "Arte Michell", descriptor: "Experiencia digital", description: "Experiencia digital con identidad visual propia y contenido dinámico gestionado desde un backend a medida.", tags: ["#Diseño", "#Backend propio"], image: profileImages.arteMichell, host: "artemichell.com", link: "https://www.artemichell.com/", device: "laptop" },
  alpacaFiesta: { brand: "Evento nacional", name: "Alpaca Fiesta", descriptor: "Landing page", description: "Landing para un evento nacional: información clara, agenda y llamados a la acción pensados para celular.", tags: ["#Landing", "#Evento"], image: profileImages.alpacaFiesta, host: "alpacafiestaperu.com", link: "https://alpacafiestaperu.com/", device: "phone" },
  ayd: { brand: "A&D Grupo", name: "A&D Grupo", descriptor: "Web corporativa", description: "Web corporativa para una concesionaria de servicios integrales: presenta sus líneas de negocio y canaliza solicitudes de cotización.", tags: ["#Corporativa", "#Cotizaciones"], image: profileImages.ayd, host: "aydgrupo.com", link: "https://aydgrupo.com/", device: "laptop" },
  boda: { brand: "Stephany & Julio", name: "Boda Stephany & Julio", descriptor: "Invitación digital", description: "Invitación de boda que se abre como un sobre, con su historia, música, cuenta regresiva, ubicación y confirmación de asistencia.", tags: ["#Invitación", "#Boda"], image: profileImages.bodaMobile, host: "boda-stephany-julio.vercel.app", link: "https://boda-stephany-julio.vercel.app/", device: "phone" },
} satisfies Record<string, ServiceExample>;

const withPrice = (service: Omit<Service, "priceFrom">): Service => ({
  ...service,
  priceFrom: Math.min(...service.plans.map((plan) => plan.min)),
});

export const services: Service[] = [
  {
    slug: "paginas-web",
    hint: "Ej.: una web para mi clínica con reservas en línea",
    title: "Páginas web",
    accent: "para tu negocio",
    summary: "Sitios rápidos y memorables que convierten visitas en clientes.",
    cover: cover("navegador-vidrio"),
    delivery: "Desde 3 días hábiles",
    metaTitle: "Páginas web en Arequipa desde S/390 | Zebware",
    metaDescription: "Creamos páginas web para negocios en Arequipa y todo el Perú desde S/390, precio final. Planes Express, Negocio y Catálogo. Cotiza por WhatsApp.",
    city: "Arequipa",
    about: "Creamos tu página web en Arequipa y todo el Perú, con tu logo, tus colores y tus productos o servicios, lista para recibir clientes por WhatsApp o formulario. ¿Necesitas un diseño único, reservas o un sistema? Lo cotizamos a medida.",
    includes: ["Inicio, Nosotros, Servicios y Contacto", "Adaptada a celular", "Tu logo y colores", "WhatsApp con mensaje listo", "Mapa y “Cómo llegar”", "Llamadas", "Redes sociales", "Formulario"],
    plans: [
      { name: "Express", min: 390, max: 390, summary: "3 días hábiles", features: ["1 sección de productos o servicios", "Hasta 6 productos o servicios con foto", "WhatsApp en cada uno", "1 ronda de cambios"] },
      { name: "Negocio", min: 690, max: 690, featured: true, summary: "5 a 7 días hábiles", features: ["Hasta 4 secciones", "Hasta 20 productos o servicios con foto", "Textos ordenados por nosotros", "Perfil de Google y reseñas en tu web", "Velocidad medida y reporte de clics a los 30 días", "1 ronda de cambios"] },
      { name: "Catálogo", min: 1390, max: 1390, summary: "10 días hábiles", features: ["Todo lo de Negocio", "Hasta 5 secciones + catálogo", "Hasta 40 productos o servicios con foto", "Buscador y opciones: tamaño, talla, sabor", "Pedido completo por WhatsApp", "Editas precios y agotados", "2 rondas de cambios"] },
    ],
    plansLead: "Precios en soles. Precio final, no se suma IGV. ¿Necesitas algo distinto? Te enviamos una cotización exacta.",
    extras: ["Producto o servicio adicional: S/10 por ítem en Express y Negocio, S/20 en Catálogo y Tienda", "Actualización después de publicar: S/15 por ítem", "Idioma adicional: desde S/400", "Dominio y hosting: aparte y a tu nombre, por tu seguridad. Te asesoramos para contratarlos al mejor precio.", "Mantenimiento: S/80 al mes, hasta 5 actualizaciones"],
    factors: [
      { title: "Páginas y secciones", detail: "Una web de una sola página no cuesta lo mismo que un sitio con varias páginas internas." },
      { title: "Panel administrativo", detail: "Si necesitas editar tú mismo textos, fotos, productos o publicaciones." },
      { title: "Funciones a medida", detail: "Reservas, usuarios, área de clientes o cotizadores programados para tu negocio." },
      { title: "Contenido", detail: "Si necesitas redacción, fotografía o video, o si ya tienes todo listo." },
      { title: "Animaciones y 3D", detail: "Efectos de scroll, animaciones a medida o escenas 3D como las de este sitio." },
      { title: "Idiomas e integraciones", detail: "Cada idioma o sistema conectado (CRM, pagos, mapas) suma trabajo." },
    ],
    faqs: [
      { question: "¿Cuánto cuesta una página web en Arequipa?", answer: "Express S/390, Negocio S/690 y Catálogo S/1,390. Es el precio final, no se suma IGV. Si necesitas algo distinto, te enviamos una cotización exacta y sin costo." },
      { question: "¿En cuánto tiempo está lista?", answer: "Express en 3 días hábiles, Negocio de 5 a 7 y Catálogo en 10, contados desde el adelanto y la entrega de todo tu material." },
      { question: "¿Qué debo entregar para empezar?", answer: "Tu logo si ya lo tienes, algunas referencias que te gusten y el material de tu negocio. Si te falta contenido, lo definimos juntos en la reunión inicial y te ayudamos a prepararlo." },
      { question: "¿El precio incluye dominio y hosting?", answer: "No. Van aparte y a tu nombre, por tu seguridad. Te asesoramos para contratarlos al mejor precio." },
      { question: "¿Cómo se paga?", answer: "50% al empezar y 50% antes de publicar, por Yape, Plin o transferencia bancaria." },
    ],
    examples: [examples.mirasol, examples.arteMichell, examples.ayd, examples.globalVertical, examples.alpacaFiesta],
  },
  {
    slug: "e-commerce",
    hint: "Ej.: una tienda de ropa con 40 productos y pago con Yape",
    title: "E-commerce",
    accent: "que vende",
    summary: "Tiendas online listas para vender, con pagos y gestión simple.",
    cover: cover("producto-celular"),
    delivery: "Desde 15 días hábiles",
    about: "Creamos tu tienda online con catálogo, carrito y pagos en línea, para que vendas las 24 horas sin depender de marketplaces. Te entregamos un panel simple para gestionar productos, pedidos y stock.",
    includes: ["Catálogo con categorías y buscador", "Carrito y checkout optimizados para celular", "Pagos con tarjeta, Yape y Plin (Culqi, Izipay o Mercado Pago)", "Panel de productos y pedidos", "Avisos de pedido por WhatsApp y correo", "SEO para productos"],
    plans: [
      { name: "Tienda", min: 2500, summary: "15 a 20 días hábiles", features: ["Hasta 5 secciones + tienda", "Hasta 50 productos cargados con foto", "Carrito y pago con tarjeta, Yape y Plin", "Envío fijo o recojo", "Panel completo y capacitación", "2 rondas de cambios"] },
      { name: "Tienda profesional", min: 3800, max: 5500, featured: true, summary: "Para catálogos grandes y más ventas.", features: ["Hasta 300 productos con tallas y colores", "Delivery con tarifas por distrito", "Cupones, ofertas y reportes de ventas", "Control de stock"] },
      { name: "Tienda a medida", min: 6000, summary: "Integrada a la operación de tu empresa.", features: ["Inventario en varios almacenes", "Boletas y facturas electrónicas (SUNAT)", "Integración con tu ERP o CRM", "Ventas mayoristas o marketplace"] },
    ],
    plansLead: "Precios en soles, no se suma IGV. ¿Necesitas algo distinto? Te enviamos una cotización exacta.",
    extras: ["Dominio y hosting: aparte y a tu nombre, por tu seguridad. Te asesoramos para contratarlos al mejor precio.", "Para cobrar en línea necesitas RUC y cuenta bancaria.", "Mantenimiento: S/80 al mes en Tienda; desde S/150 en las demás", "Producto adicional: S/20 por ítem en Tienda; en las demás se cotiza por volumen", "La comisión por venta la cobra cada pasarela de pago"],
    factors: [
      { title: "Cantidad de productos", detail: "Número de productos, categorías y variantes como tallas o colores." },
      { title: "Métodos de pago", detail: "Izipay, Mercado Pago, Culqi, Yape, Plin o transferencia." },
      { title: "Envíos y delivery", detail: "Zonas, tarifas por distrito, recojo en tienda o integración con courier." },
      { title: "Facturación electrónica", detail: "Emisión automática de boletas y facturas conectada a SUNAT." },
      { title: "Carga de productos", detail: "Si cargamos nosotros el catálogo o lo hace tu equipo." },
      { title: "Integraciones", detail: "Conexión con tu sistema de inventario, ERP o redes sociales." },
    ],
    examples: [examples.kuroSushi],
  },
  {
    slug: "apps-moviles",
    hint: "Ej.: una app para que mis clientes acumulen puntos",
    title: "Apps móviles",
    accent: "iOS y Android",
    summary: "Aplicaciones iOS y Android con experiencias fluidas.",
    cover: cover("app-en-mano"),
    delivery: "Desde 4 semanas",
    about: "Desarrollamos aplicaciones para iOS y Android con una sola base de código, desde la idea y el diseño hasta la publicación en las tiendas. Si quieres validar tu idea primero, empezamos con una app web que se instala desde el navegador.",
    includes: ["Diseño de experiencia (UX/UI)", "Prototipo navegable antes de programar", "Registro e inicio de sesión", "Panel de administración web", "Pruebas en dispositivos reales", "Código y cuentas a tu nombre"],
    plans: [
      { name: "App web (PWA)", min: 2500, max: 5000, summary: "Se instala desde el navegador, sin pasar por las tiendas.", features: ["Funciona en iOS, Android y computadora", "Ícono en la pantalla de inicio", "Ideal para validar una idea o uso interno", "Hasta 8 pantallas"] },
      { name: "App MVP iOS y Android", min: 8000, max: 15000, featured: true, summary: "Tu primera versión publicada en las tiendas.", features: ["Publicación en App Store y Google Play", "Notificaciones push", "Hasta 15 pantallas", "Base de datos y usuarios"] },
      { name: "App de negocio", min: 15000, max: 35000, summary: "Para productos con pagos e integraciones.", features: ["Pagos y suscripciones dentro de la app", "API propia y roles de usuario", "Mapas, GPS, cámara o QR", "Integración con tus sistemas"] },
    ],
    extras: ["Cuenta de Apple: US$ 99 al año", "Cuenta de Google Play: US$ 25 una sola vez", "Mantenimiento anual: entre 15% y 25% del desarrollo"],
    factors: [
      { title: "Pantallas y funciones", detail: "Cuantas más pantallas y flujos, mayor el desarrollo y las pruebas." },
      { title: "Backend y datos", detail: "Base de datos, usuarios, roles y lógica de negocio a medida." },
      { title: "Pagos en la app", detail: "Cobros, suscripciones o recargas dentro de la aplicación." },
      { title: "Funciones del celular", detail: "Mapas, GPS, cámara, escaneo de QR o trabajo sin conexión." },
      { title: "Publicación", detail: "App web, o publicación y revisión en App Store y Google Play." },
      { title: "Mantenimiento", detail: "Actualizaciones de sistema operativo, mejoras y soporte." },
    ],
    examples: [examples.kuroNakama],
  },
  {
    slug: "ia-y-automatizaciones",
    hint: "Ej.: responder WhatsApp y agendar citas de mi clínica",
    title: "IA y automatizaciones",
    accent: "que trabajan por ti",
    summary: "Agentes, chatbots y flujos automáticos que hacen crecer tu empresa.",
    cover: cover("automatizacion-flujos"),
    delivery: "Desde 10 días hábiles",
    metaDescription: "Asistentes de WhatsApp con IA para negocios en Perú desde S/690, pago único. Responden, cotizan, agendan citas y toman pedidos. Mantenimiento opcional.",
    ctaLabel: "Consultar disponibilidad",
    about: "Un asistente que responde a tus clientes por WhatsApp con la información de tu negocio: precios, productos, horarios y promociones. Según el que elijas, también cotiza, agenda citas o toma pedidos. Pagas la instalación una sola vez; el mantenimiento es opcional.",
    includes: ["Base de datos hecha para tu negocio", "Responde preguntas las 24 horas", "Alertas por Telegram", "Pasa el chat a una persona cuando hace falta", "Pruebas antes de activar", "Capacitación", "30 días de garantía por fallas", "Sin mensualidades obligatorias de Zebware"],
    plans: [
      { name: "Informativo", min: 690, max: 690, summary: "Si te repiten las mismas preguntas.", features: ["Hasta 20 preguntas", "Hasta 20 productos o servicios", "Te avisa por Telegram y te pasa el chat", "Entrega en 10 días hábiles"] },
      { name: "Comercial", min: 1290, max: 1290, summary: "Si vendes con cotización.", features: ["Conoce al interesado y le cotiza", "Guarda los interesados en una hoja de Google", "Hasta 35 preguntas y 40 productos o servicios", "Entrega en 15 días hábiles"] },
      { name: "Reservas", min: 1490, max: 1490, summary: "Si atiendes con cita.", features: ["Agenda, cambia y cancela citas", "Envía un recordatorio por cita", "Panel de citas con Google Calendar", "Hasta 45 preguntas y 30 servicios", "Entrega en 15 días hábiles"] },
      { name: "Pedidos", min: 2490, max: 2490, summary: "Si vendes productos con recojo o delivery.", features: ["Arma el pedido y suma el delivery por zona", "Panel de pedidos en vivo, con estados", "Registro de pedidos y ventas por día", "Cambias precios y ocultas agotados", "Hasta 70 preguntas y 100 productos", "Entrega en 20 días hábiles"] },
      { name: "Completo", min: 3490, max: 3490, summary: "Si cotizas, atiendes con cita y vendes productos.", features: ["Todo lo de Comercial, Reservas y Pedidos", "Panel de citas y panel de pedidos", "Hasta 100 preguntas y 150 productos o servicios", "3 personas reciben alertas", "Entrega en 30 días hábiles"] },
    ],
    extras: ["Meta (WhatsApp), IA y servidor: los pagas directo a cada proveedor", "Revisión suelta: S/70 hasta 10 cambios; S/120 hasta 20 en Pedidos y Completo", "Otra persona que recibe alertas: S/50", "10 preguntas más: S/100", "20 productos o servicios más: S/100", "Otra agenda: S/200", "Otro idioma: S/200", "Entender notas de voz: S/250", "Otro local en Informativo, Comercial o Reservas: S/350", "CRM, caja, ERP, cobros en línea u otra automatización: se cotiza"],
    factors: [
      { title: "Lo que hará el asistente", detail: "Responder preguntas, cotizar, agendar citas o tomar pedidos." },
      { title: "Preguntas", detail: "Cuántos temas distintos debe saber responder sobre tu negocio." },
      { title: "Productos o servicios", detail: "Cuántos cargamos con su precio en tu base de datos." },
      { title: "Panel", detail: "Reservas incluye panel de citas; Pedidos, panel de pedidos; Completo, los dos." },
      { title: "Locales y agendas", detail: "Cada local o calendario adicional suma configuración y pruebas." },
      { title: "Integraciones", detail: "Conectar tu CRM, caja, ERP o cobros en línea se cotiza aparte." },
    ],
    examples: [examples.mfh],
  },
  {
    slug: "invitaciones-digitales",
    hint: "Ej.: una invitación de boda para 120 invitados",
    title: "Invitaciones digitales",
    accent: "que sorprenden",
    summary: "Invitaciones interactivas que sorprenden a tus invitados.",
    cover: cover("novia-invitacion"),
    delivery: "Desde 3 días hábiles",
    about: "Diseñamos invitaciones web a medida para bodas, quinceañeros, cumpleaños y eventos corporativos, no plantillas repetidas: se comparten por WhatsApp con un link y tus invitados confirman asistencia en segundos.",
    includes: ["Diseño personalizado para tu evento", "Música y cuenta regresiva", "Ubicación con Google Maps", "Confirmación de asistencia por WhatsApp", "Link listo para compartir", "Cambios incluidos antes de enviarla"],
    plans: [
      { name: "Invitación esencial", min: 150, max: 250, summary: "Todo lo necesario para tu evento.", features: ["Hasta 5 secciones", "Itinerario y dress code", "Galería de hasta 10 fotos", "Entrega en 3 días hábiles"] },
      { name: "Invitación premium", min: 300, max: 450, featured: true, summary: "Con invitados con nombre y control de asistencia.", features: ["Invitación personalizada por invitado", "Panel para ver quién confirmó", "Mesa de regalos y hospedaje", "Animación de apertura a medida"] },
      { name: "Evento corporativo", min: 600, summary: "Para lanzamientos, congresos y eventos de empresa.", features: ["Registro de asistentes con base de datos", "Acreditación con código QR", "Identidad visual de tu marca", "Agenda y ponentes"] },
    ],
    extras: ["Dominio propio (ej. tu-boda.com): desde S/80 al año", "Entrega urgente en 48 horas: +30%"],
    factors: [
      { title: "Secciones", detail: "Itinerario, dress code, mesa de regalos, hospedaje y más." },
      { title: "Animaciones", detail: "Efectos de apertura, transiciones y detalles interactivos." },
      { title: "Lista de invitados", detail: "Invitaciones con nombre y panel para ver quién confirmó." },
      { title: "Fotos y video", detail: "Galerías, video de presentación o sesión de fotos previa." },
      { title: "Dominio propio", detail: "Un link personalizado como tu-boda.com." },
      { title: "Fecha de entrega", detail: "Los pedidos urgentes pueden tener un recargo." },
    ],
    examples: [examples.boda],
  },
].map(withPrice);

/** Projects shown on the home page. */
export const featuredWorks: ServiceExample[] = [examples.mirasol, examples.arteMichell, examples.ayd];

export const findService = (slug: string) => services.find((service) => service.slug === slug);

export const webPlanComparisonGroups = [
  {
    category: "Diseño",
    rows: [
      { feature: "Secciones de productos o servicios", values: ["1", "Hasta 4", "Hasta 5 + catálogo", "Hasta 5 + tienda"] },
      { feature: "Productos o servicios cargados con foto", values: ["Hasta 6", "Hasta 20", "Hasta 40", "Hasta 50"] },
      { feature: "Tu logo y colores", values: ["✓", "✓", "✓", "✓"] },
      { feature: "Textos ordenados por nosotros", values: ["—", "✓", "✓", "✓"] },
      { feature: "Buscador de productos o servicios", values: ["—", "—", "✓", "✓"] },
      { feature: "Opciones por producto: tamaño, talla, sabor", values: ["—", "—", "✓", "✓"] },
    ],
  },
  {
    category: "WhatsApp y contacto",
    rows: [
      { feature: "WhatsApp flotante", values: ["✓", "✓", "✓", "✓"] },
      { feature: "WhatsApp en cada producto o servicio", values: ["✓", "✓", "✓", "Para dudas"] },
      { feature: "Mensajes: cotizar · reservar · delivery", values: ["—", "✓", "✓", "✓"] },
      { feature: "Pedido completo por WhatsApp", values: ["—", "—", "✓", "—"] },
      { feature: "Mapa + “Cómo llegar”", values: ["✓", "✓", "✓", "✓"] },
      { feature: "Llamar · redes · formulario", values: ["✓", "✓", "✓", "✓"] },
    ],
  },
  {
    category: "Ventas en línea",
    rows: [
      { feature: "Carrito", values: ["—", "—", "Lista a WhatsApp", "✓"] },
      { feature: "Pago con tarjeta · Yape · Plin", values: ["—", "—", "—", "✓"] },
    ],
  },
  {
    category: "Google y resultados",
    rows: [
      { feature: "Perfil de Google configurado", values: ["—", "✓", "✓", "✓"] },
      { feature: "Reseñas de Google en tu web", values: ["—", "✓", "✓", "✓"] },
      { feature: "Velocidad medida", values: ["—", "✓", "✓", "✓"] },
      { feature: "Reporte de clics a los 30 días", values: ["—", "✓", "✓", "✓"] },
    ],
  },
  {
    category: "Servicio",
    rows: [
      { feature: "Tú editas", values: ["—", "—", "Precios y agotados", "Panel completo"] },
      { feature: "Capacitación", values: ["—", "—", "Video 30 min", "✓"] },
      { feature: "Rondas de cambios", values: ["1", "1", "2", "2"] },
      { feature: "Corrección de fallas", values: ["15 días", "15 días", "30 días", "30 días"] },
      { feature: "Dominio y hosting", values: ["Aparte", "Aparte", "Aparte", "Aparte"] },
    ],
  },
  {
    category: "Plazo de entrega",
    rows: [
      { feature: "Días hábiles desde tu material", values: ["3 días", "5–7 días", "10 días", "15–20 días"] },
    ],
  },
] satisfies { category: string; rows: { feature: string; values: [string, string, string, string] }[] }[];

export const webPlanComparisonNotes = [
  { title: "Catálogo", detail: "Pedido con cantidad, fecha y recojo o delivery por distrito. No incluye pago en línea, stock automático ni facturación electrónica." },
  { title: "Tienda", detail: "Envío fijo o recojo y pasarela configurada. Requiere RUC y cuenta bancaria. No incluye comisión de pasarela, facturación electrónica ni couriers. El plazo suma la aprobación de la pasarela." },
  { title: "¿Diseño único, reservas o un sistema?", detail: "Lo cotizamos a medida." },
];

const groupThousands = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const formatPrice = (value: number) => `S/${groupThousands(value)}`;

export const formatPlanPrice = (plan: ServicePlan) =>
  plan.max === plan.min ? formatPrice(plan.min) : plan.max ? `${formatPrice(plan.min)} – ${groupThousands(plan.max)}` : `Desde ${formatPrice(plan.min)}`;
