import { findService, formatPlanPrice, formatPrice } from "./services";
import { SITE_URL, type PageMeta } from "../lib/seo";

const web = findService("paginas-web")!;
const store = findService("e-commerce")!;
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
  figure?: { image: string; alt: string; link: string; linkLabel: string };
};

export type Guide = {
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

export const guides: Guide[] = [priceGuide, restaurantGuide];

export const findGuide = (path: string) => guides.find((guide) => guide.meta.path === path);
