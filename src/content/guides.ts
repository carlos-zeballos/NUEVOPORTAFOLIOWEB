import { assistantMaintenance, providerCosts } from "./assistants";
import { contact } from "./site";
import { findService, formatPlanPrice, formatPrice, type Service } from "./services";
import { SITE_URL, type PageMeta } from "../lib/seo";

const web = findService("paginas-web")!;
const store = findService("e-commerce")!;
const assistants = findService("ia-y-automatizaciones")!;
const [express, business, catalog] = web.plans;
const storePlan = store.plans[0];

/** Every section starts with an <h2>; what follows depends on which fields it fills. */
export type GuideSection = {
  heading: string;
  text?: string;
  plans?: { name: string; price: string; time: string; fit: string }[];
  /** Term and explanation pairs. */
  list?: { title: string; detail: string }[];
  bullets?: string[];
  links?: { label: string; href: string }[];
  table?: { caption: string; head: string[]; rows: string[][]; note?: string };
  figure?: { image: string; alt: string; link: string; linkLabel: string };
};

export type Guide = {
  /** Service the guide leads to: breadcrumb, back link and plans button. */
  service: Service;
  whatsapp: string;
  kicker: string;
  title: string;
  accent: string;
  /** Short name for breadcrumbs and links between guides. */
  label: string;
  published: string;
  publishedLabel: string;
  /** Direct answer shown first, on its own. */
  answer: string;
  sections: GuideSection[];
  cta: string;
  meta: PageMeta;
};

const priceGuide: Guide = {
  service: web,
  whatsapp: contact.whatsappWeb,
  kicker: "Guía de precios",
  title: "¿Cuánto cuesta una página web",
  accent: "en Arequipa?",
  label: "¿Cuánto cuesta una página web en Arequipa?",
  published: "2026-12-30",
  publishedLabel: "30 de diciembre de 2026",
  answer: `En Zebware, una página web en Arequipa cuesta ${formatPrice(express.min)}, ${formatPrice(business.min)} o ${formatPrice(catalog.min)}, según cuántos productos o servicios quieras mostrar. Una tienda online con pago en línea empieza en ${formatPrice(storePlan.min)}. Son precios finales: no se suma IGV. El dominio y el hosting van aparte.`,
  sections: [
    { heading: "Precios por plan", plans: [
    { ...express, fit: "Para empezar rápido, con hasta 6 productos o servicios." },
    { ...business, fit: "Para explicar mejor tu negocio, con hasta 20 productos o servicios." },
    { ...catalog, fit: "Para recibir pedidos por WhatsApp, con hasta 40 productos o servicios." },
    { ...storePlan, fit: "Para cobrar en línea, con hasta 50 productos cargados." },
  ].map((plan) => ({ name: plan.name, price: formatPlanPrice(plan), time: plan.summary, fit: plan.fit })) },
    { heading: "Tres ejemplos con números", list: [
    { title: "Una barbería con 6 servicios", detail: `Le alcanza con Express: ${formatPrice(express.min)}. Cada servicio lleva su foto y su botón de WhatsApp.` },
    { title: "Un consultorio con 25 servicios", detail: `Negocio incluye 20. Los 5 adicionales cuestan S/10 cada uno: ${formatPrice(business.min)} + S/50 = ${formatPrice(business.min + 50)}.` },
    { title: "Una pastelería con 45 productos", detail: `Catálogo incluye 40. Los 5 adicionales cuestan S/20 cada uno: ${formatPrice(catalog.min)} + S/100 = ${formatPrice(catalog.min + 100)}.` },
  ] },
    { heading: "Qué se paga aparte", bullets: [
    "Dominio y hosting: los contratas a tu nombre, por tu seguridad. Te asesoramos para conseguir el mejor precio.",
    "Producto o servicio adicional: S/10 por ítem en Express y Negocio, S/20 en Catálogo y Tienda.",
    "Actualización después de publicar: S/15 por ítem.",
    "Mantenimiento, si lo quieres: S/80 al mes, con hasta 5 actualizaciones.",
  ] },
    { heading: "Cuánto cobran otros en Arequipa", text: "El 30 de diciembre de 2026 buscamos páginas web en Arequipa en Google y encontramos tres proveedores que anuncian su precio: uno ofrece landing desde US$100 y web corporativa desde US$400; otro, web de una sola página desde S/450 y corporativa desde S/850; y el tercero, páginas para emprendedores y pequeñas empresas desde S/850. Lo que incluye cada uno varía, así que pide siempre la cotización por escrito." },
    { heading: "Qué preguntar antes de contratar", bullets: [
    "¿El precio es final o se suma IGV?",
    "¿El dominio y el hosting quedan a mi nombre?",
    "¿Cuántos productos o servicios incluye, y cuánto cuesta cada uno adicional?",
    "¿Cuántas rondas de cambios tengo?",
    "¿Desde qué día se cuenta el plazo de entrega?",
    "¿Cuánto cuesta actualizar la web después?",
  ] },
    { heading: "Cómo se paga", text: "En Zebware pagas 50% al empezar y 50% antes de publicar, por Yape, Plin o transferencia bancaria. El plazo se cuenta desde el adelanto y la entrega de todo tu material." },
  ],
  cta: "Cuéntanos qué vendes y te decimos qué plan te conviene.",
  meta: {
    title: "¿Cuánto cuesta una página web en Arequipa? | Zebware",
    description: `Precios de páginas web en Arequipa: ${formatPrice(express.min)}, ${formatPrice(business.min)} y ${formatPrice(catalog.min)}, precio final. Qué incluye cada plan, qué se paga aparte y qué preguntar antes de contratar.`,
    path: "/guias/cuanto-cuesta-pagina-web-arequipa",
    image: `${SITE_URL}/og/paginas-web.jpg`,
    imageAlt: "Páginas web para tu negocio, de Zebware",
  },
};

const extraDishes = 20;

const restaurantGuide: Guide = {
  service: web,
  whatsapp: contact.whatsappWeb,
  kicker: "Guía para restaurantes",
  title: "Página web para restaurantes",
  accent: "en Arequipa",
  label: "Página web para restaurantes en Arequipa: qué debe tener y cuánto cuesta",
  published: "2026-12-31",
  publishedLabel: "31 de diciembre de 2026",
  answer: `La web de un restaurante debe resolver cuatro cosas desde el celular: ver la carta con precios, pedir o reservar por WhatsApp, saber si está abierto y cómo llegar. En Zebware cuesta ${formatPrice(express.min)}, ${formatPrice(business.min)} o ${formatPrice(catalog.min)}, precio final, según cuántos platos muestres y cómo recibas los pedidos. El dominio y el hosting van aparte.`,
  sections: [
    {
      heading: "Qué debe tener",
      list: [
        { title: "La carta en texto, con precios", detail: "Una foto de la carta obliga a hacer zoom. En texto se lee bien en el celular, y Google y los asistentes de IA entienden mejor qué platos tienes." },
        { title: "Un botón de WhatsApp en cada plato", detail: "El cliente te escribe con el plato ya elegido, sin tener que explicar cuál vio." },
        { title: "Horario y día de descanso", detail: "Así nadie llega con el local cerrado. Debe decir lo mismo que tu ficha de Google Maps." },
        { title: "Mapa y botón “Cómo llegar”", detail: "Con la dirección y el distrito escritos: Yanahuara, Cayma, Cercado o el que sea." },
        { title: "Fotos de tus platos", detail: "Propias, con buena luz y del plato tal como lo sirves. Mejor pocas y buenas que muchas oscuras." },
      ],
    },
    {
      heading: "Qué plan te conviene",
      plans: [
        { ...express, fit: "Para mostrar tus especialidades: hasta 6 platos, cada uno con su WhatsApp." },
        { ...business, fit: "Para carta corta, reservas y delivery por WhatsApp: hasta 20 platos." },
        { ...catalog, fit: "Para recibir el pedido completo por WhatsApp y cambiar tú los precios: hasta 40 platos." },
        { ...storePlan, fit: "Para cobrar en línea con tarjeta, Yape o Plin: hasta 50 platos. Necesitas RUC." },
      ].map((plan) => ({ name: plan.name, price: formatPlanPrice(plan), time: plan.summary, fit: plan.fit })),
    },
    {
      heading: "Tres ejemplos con números",
      list: [
        { title: "Una cafetería que muestra sus 6 especialidades", detail: `Express: ${formatPrice(express.min)}.` },
        { title: "Una picantería con 20 platos y reservas por WhatsApp", detail: `Negocio: ${formatPrice(business.min)}. Incluye configurar tu Perfil de Google y mostrar tus reseñas en la web.` },
        { title: "Una pollería con 60 platos que recibe pedidos", detail: `Catálogo incluye 40. Los ${extraDishes} adicionales cuestan S/20 cada uno: ${formatPrice(catalog.min)} + S/${extraDishes * 20} = ${formatPrice(catalog.min + extraDishes * 20)}.` },
      ],
    },
    {
      heading: "¿Carta QR o página web?",
      text: "Si solo quieres que lean la carta en la mesa, te alcanza con una herramienta de carta QR: hay gratuitas y otras desde unos S/18 al mes. Una web propia te conviene cuando quieres que te encuentren en Google, recibir pedidos o reservas por WhatsApp y tener tu dirección a tu nombre. El QR de la mesa puede abrir esa misma web.",
    },
    {
      heading: "Un ejemplo real: Kuro Sushi",
      text: "Kuro Sushi es un restaurante nikkei de Yanahuara. Su web muestra la carta y las promociones con precio, recibe pedidos y reservas por WhatsApp, y dice el horario, el día de descanso y cómo llegar. También enlaza a sus aplicaciones de delivery y a su programa de puntos. Es un proyecto a medida, más amplio que los planes de esta guía. Lo hizo Carlos Zeballos, que además fundó el restaurante.",
      figure: { image: new URL("../public/Assets/guias/kuro-sushi-inicio.webp", import.meta.url).href, alt: "Portada de la web de Kuro Sushi, restaurante nikkei de Yanahuara, Arequipa", link: "https://kurosushifusion.com/", linkLabel: "Ver la web de Kuro Sushi" },
    },
    {
      heading: "Qué necesitas para empezar",
      bullets: [
        "Tu carta con precios al día.",
        "Fotos de tus platos, si ya las tienes.",
        "Tu logo, si ya lo tienes.",
        "Horario, día de descanso y dirección exacta.",
        "El número de WhatsApp que atiende los pedidos.",
        "Zonas de delivery y costo por distrito, si repartes.",
      ],
    },
  ],
  cta: "Envíanos tu carta y te decimos qué plan te conviene.",
  meta: {
    title: "Página web para restaurantes en Arequipa | Zebware",
    description: `Qué debe tener la web de un restaurante en Arequipa y cuánto cuesta: desde ${formatPrice(express.min)}, precio final. Carta, pedidos y reservas por WhatsApp, con ejemplos.`,
    path: "/guias/pagina-web-para-restaurantes-arequipa",
    image: `${SITE_URL}/og/paginas-web.jpg`,
    imageAlt: "Páginas web para tu negocio, de Zebware",
  },
};

const assistantFit = [
  "Si te repiten las mismas preguntas: precios, horarios, ubicación.",
  "Si vendes con cotización y quieres guardar los datos de cada interesado.",
  "Si atiendes con cita: agenda, cambia, cancela y recuerda.",
  "Si vendes productos con recojo o delivery: arma y suma el pedido.",
  "Si cotizas, atiendes con cita y vendes productos.",
];

const [informative, , , ordersAssistant] = assistants.plans;
const [quarterly] = assistantMaintenance.plans;

const chatbotGuide: Guide = {
  service: assistants,
  whatsapp: `${contact.whatsapp.split("?")[0]}?text=${encodeURIComponent("Hola Zebware, quiero un asistente de WhatsApp para mi negocio")}`,
  kicker: "Guía de chatbots",
  title: "¿Cuánto cuesta un chatbot de WhatsApp",
  accent: "en Perú?",
  label: "¿Cuánto cuesta un chatbot de WhatsApp en Perú?",
  published: "2026-12-31",
  publishedLabel: "31 de diciembre de 2026",
  answer: `Un chatbot de WhatsApp tiene dos costos: instalarlo y mantenerlo funcionando. En Zebware la instalación va de ${formatPrice(informative.min)} a ${formatPrice(assistants.plans[4].min)}, pago único y sin mensualidad obligatoria. Aparte pagas WhatsApp, la IA y el servidor directo a cada proveedor: entre ${providerCosts.rows[0].total.replace(" – ", " y S/")} al mes para unas ${providerCosts.rows[0].volume} conversaciones, según nuestro estimado.`,
  sections: [
    {
      heading: "Primero: ¿necesitas pagar uno?",
      list: [
        { title: "Respuestas automáticas de WhatsApp Business", detail: "La aplicación ya trae mensaje de bienvenida, mensaje de ausencia y respuestas rápidas. Si recibes pocos mensajes, empieza por ahí." },
        { title: "Bot de menú: “responde 1, 2 o 3”", detail: "El cliente elige opciones fijas. Sirve para ordenar consultas simples, pero no entiende preguntas escritas libremente." },
        { title: "Asistente con IA", detail: "Entiende preguntas escritas de distintas formas y responde con los datos de tu negocio. Según el que elijas, también cotiza, agenda citas o toma pedidos. Es el que instala Zebware." },
      ],
    },
    {
      heading: "Cuánto cuesta instalarlo",
      plans: assistants.plans.map((plan, index) => ({ name: plan.name, price: formatPlanPrice(plan), time: plan.features[plan.features.length - 1], fit: assistantFit[index] })),
    },
    {
      heading: "Cuánto se paga cada mes",
      text: "Meta cobra por los mensajes que envía el asistente y, desde el 1 de octubre de 2026, también por los que responden a un cliente. A eso se suman la IA y el servidor. Pagas directo a cada proveedor, con tu tarjeta; Zebware no recibe ese dinero.",
      table: { caption: "Gasto mensual estimado en WhatsApp, IA y servidor", head: ["Conversaciones al mes", "Gasto mensual estimado"], rows: providerCosts.rows.map((row) => [`${row.volume} (${row.daily})`, row.total]), note: providerCosts.note },
    },
    {
      heading: "Dos ejemplos del primer mes",
      list: [
        { title: "Un gimnasio al que le preguntan siempre lo mismo", detail: `Informativo: ${formatPrice(informative.min)} una sola vez. Con 300 conversaciones, suma ${providerCosts.rows[0].total} al mes en proveedores.` },
        { title: "Una dulcería que recibe pedidos con delivery", detail: `Pedidos: ${formatPrice(ordersAssistant.min)} una sola vez. Con 600 conversaciones, suma ${providerCosts.rows[1].total} al mes en proveedores.` },
      ],
    },
    {
      heading: "Mantenimiento: opcional",
      text: `El asistente funciona sin contratarlo. Si quieres que revisemos y actualicemos sus respuestas dos veces al mes, el plan de 3 meses cuesta ${quarterly.basic.total} en Informativo, Comercial y Reservas, y ${quarterly.full.total} en Pedidos y Completo.`,
    },
    {
      heading: "Cuánto cobran otros en Perú",
      text: "El 30 y 31 de diciembre de 2026 revisamos en Google a proveedores que publican su precio. Uno cobra desde S/800 de instalación más S/550 a S/1,500 al mes. Otro ofrece chatbots a medida desde S/2,500, y desde S/7,000 con IA, más mensualidad. También hay plataformas que configuras tú: una va de gratis a S/729 al mes. Compara siempre el total del primer año, no solo la instalación.",
    },
    {
      heading: "Qué preguntar antes de contratar",
      bullets: [
        "¿Es pago único o hay mensualidad obligatoria?",
        "¿Quién paga a Meta, la IA y el servidor, y cuánto sería con mis conversaciones?",
        "¿El número de WhatsApp y las cuentas quedan a mi nombre?",
        "¿Qué pasa cuando el asistente no sabe responder?",
        "¿Cuánto cuesta cambiar un precio o un horario después?",
        "¿Qué garantía tiene si falla?",
      ],
    },
  ],
  cta: "Cuéntanos qué te preguntan tus clientes y te decimos si te conviene un asistente.",
  meta: {
    title: "¿Cuánto cuesta un chatbot de WhatsApp en Perú? | Zebware",
    description: `Precio de un chatbot de WhatsApp con IA en Perú: desde ${formatPrice(informative.min)}, pago único. Cuánto se paga al mes a Meta y otros proveedores, con ejemplos y opciones gratis.`,
    path: "/guias/cuanto-cuesta-chatbot-whatsapp-peru",
    image: `${SITE_URL}/og/ia-y-automatizaciones.jpg`,
    imageAlt: "IA y automatizaciones de Zebware",
  },
};

const googleHelp = "https://support.google.com/business/answer";

const mapsGuide: Guide = {
  service: web,
  whatsapp: contact.whatsappWeb,
  kicker: "Guía de Google Maps",
  title: "Cómo poner mi negocio",
  accent: "en Google Maps",
  label: "Cómo poner mi negocio en Google Maps",
  published: "2026-12-31",
  publishedLabel: "31 de diciembre de 2026",
  answer: "Entra a business.google.com/add con tu cuenta de Google, escribe los datos de tu negocio y verifícalo con el método que Google te ofrezca. Es gratis. La revisión puede tardar hasta 5 días hábiles, o más si te toca un código por correo postal. Si no tienes local, también puedes aparecer: ocultas tu dirección y marcas la zona que atiendes.",
  sections: [
    {
      heading: "Antes de empezar: ¿tu negocio puede aparecer?",
      list: [
        { title: "Si recibes clientes en tu local", detail: "Sí. Pones tu dirección exacta. Google pide que el local tenga un letrero fijo con el nombre del negocio." },
        { title: "Si vas a donde está el cliente", detail: "Sí. Es el caso de un gasfitero o un servicio a domicilio. Si no atiendes en tu dirección, ocúltala y marca los distritos o ciudades donde trabajas." },
        { title: "Si solo vendes por internet", detail: "Google exige un local que reciba clientes o atenderlos donde ellos están. Si no cumples ninguna de las dos, te conviene aparecer con una web." },
      ],
    },
    {
      heading: "Los pasos",
      list: [
        { title: "1. Busca tu negocio en Google Maps", detail: "Puede que ya exista una ficha. Si la encuentras, elige “Reclamar esta empresa” y luego “Administrar ahora”, en vez de crear otra." },
        { title: "2. Si no existe, créala", detail: "Entra a business.google.com/add y elige “Agrega tu empresa a Google”." },
        { title: "3. Escribe el nombre real", detail: "El mismo de tu letrero y tus redes. No le agregues distrito, teléfono ni frases como “el mejor de Arequipa”: Google no lo permite." },
        { title: "4. Elige la categoría principal", detail: "La que mejor describe lo que haces. “Cevichería” dice más que “Restaurante”." },
        { title: "5. Agrega dirección o zona, teléfono y horario", detail: "Usa un teléfono que contestes: Google puede verificarte con una llamada o un SMS." },
        { title: "6. Verifica el negocio", detail: "Google decide qué métodos te ofrece y no se pueden cambiar. A veces pide más de uno." },
      ],
    },
    {
      heading: "Si te pide un video",
      text: "Se graba desde el celular, en tu Perfil de Negocio. Debe durar al menos 30 segundos, de corrido y sin editar. No muestres documentos de identidad, cuentas bancarias ni rostros de otras personas.",
      table: {
        caption: "Qué mostrar en el video de verificación",
        head: ["Qué debes mostrar", "Con local", "Sin local"],
        rows: [
          ["Dónde estás", "La calle, el número o negocios vecinos", "La calle o un punto conocido de tu zona"],
          ["Que el negocio existe", "La fachada o el letrero con tu nombre", "Tus herramientas, tarjetas o ropa con tu marca"],
          ["Que lo manejas tú", "La caja, la cocina o el almacén", "Tú trabajando, o una factura o recibo a nombre del negocio"],
        ],
      },
    },
    {
      heading: "Errores que te retrasan",
      bullets: [
        "Cambiar el nombre, la dirección o la categoría mientras esperas un código postal: el código deja de servir.",
        "Pedir otro código postal: anula el anterior.",
        "Compartir tu código de verificación. Google nunca te lo pide.",
        "Usar una oficina virtual o una casilla postal donde no trabajas.",
        "Poner un nombre distinto al de tu letrero.",
      ],
    },
    {
      heading: "Cómo salir más arriba",
      text: "Google ordena los resultados por relevancia, distancia y popularidad. Nadie puede pagarle para subir en esos resultados, así que desconfía de quien te garantice el primer puesto. Los anuncios van aparte. Esto sí ayuda:",
      bullets: [
        "Completa todo: horario, feriados, servicios y formas de atención.",
        "Sube fotos propias de tu local, tus productos y tu trabajo.",
        "Pide reseñas a tus clientes con el enlace o el código QR de tu ficha. No ofrezcas descuentos ni regalos a cambio: está prohibido.",
        "Responde las reseñas, también las malas, con amabilidad.",
        "Consigue que otras webs enlacen a la tuya.",
      ],
    },
    {
      heading: "¿Te hace falta una página web?",
      text: `Para aparecer en Google Maps, no. La ficha muestra dónde estás y a qué hora atiendes. Una web te sirve para explicar tus servicios, mostrar tus productos con precio y salir también en búsquedas donde no aparece el mapa. En Zebware, el plan Negocio cuesta ${formatPrice(business.min)} e incluye configurar tu Perfil de Google y mostrar tus reseñas en la web. La verificación la haces tú, porque Google se la pide al negocio.`,
    },
    {
      heading: "Ayuda oficial de Google",
      text: "Revisamos estas páginas el 31 de diciembre de 2026. Google puede cambiar los pasos.",
      links: [
        { label: "Agregar o reclamar tu negocio", href: `${googleHelp}/2911778?hl=es-419` },
        { label: "Verificar tu negocio", href: `${googleHelp}/7107242?hl=es-419` },
        { label: "Grabar el video de verificación", href: `${googleHelp}/14271705?hl=es-419` },
        { label: "Reglas sobre nombre, dirección y zona de servicio", href: `${googleHelp}/3038177?hl=es-419` },
        { label: "Mejorar tu puesto en los resultados locales", href: `${googleHelp}/7091?hl=es-419` },
      ],
    },
  ],
  cta: "¿Quieres una web que acompañe tu ficha de Google? Cuéntanos qué vendes.",
  meta: {
    title: "Cómo poner mi negocio en Google Maps gratis | Zebware",
    description: "Pasos para poner tu negocio en Google Maps gratis, con o sin local: crear la ficha, verificarla por video y conseguir reseñas. Con enlaces a la ayuda oficial.",
    path: "/guias/como-poner-mi-negocio-en-google-maps",
    image: `${SITE_URL}/og/paginas-web.jpg`,
    imageAlt: "Páginas web para tu negocio, de Zebware",
  },
};

export const guides: Guide[] = [priceGuide, restaurantGuide, chatbotGuide, mapsGuide];

export const findGuide = (path: string) => guides.find((guide) => guide.meta.path === path);
