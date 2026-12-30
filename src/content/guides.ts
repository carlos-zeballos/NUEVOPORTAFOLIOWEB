import { findService, formatPlanPrice, formatPrice } from "./services";
import { GUIDE_PRICE_PATH } from "../lib/router";
import { SITE_URL, type PageMeta } from "../lib/seo";

const web = findService("paginas-web")!;
const store = findService("e-commerce")!;
const [express, business, catalog] = web.plans;
const storePlan = store.plans[0];

export const priceGuide = {
  published: "2026-12-30",
  publishedLabel: "30 de diciembre de 2026",
  title: "¿Cuánto cuesta una página web",
  accent: "en Arequipa?",
  answer: `En Zebware, una página web en Arequipa cuesta ${formatPrice(express.min)}, ${formatPrice(business.min)} o ${formatPrice(catalog.min)}, según cuántos productos o servicios quieras mostrar. Una tienda online con pago en línea empieza en ${formatPrice(storePlan.min)}. Son precios finales: no se suma IGV. El dominio y el hosting van aparte.`,
  plans: [
    { ...express, fit: "Para empezar rápido, con hasta 6 productos o servicios." },
    { ...business, fit: "Para explicar mejor tu negocio, con hasta 20 productos o servicios." },
    { ...catalog, fit: "Para recibir pedidos por WhatsApp, con hasta 40 productos o servicios." },
    { ...storePlan, fit: "Para cobrar en línea, con hasta 50 productos cargados." },
  ].map((plan) => ({ name: plan.name, price: formatPlanPrice(plan), time: plan.summary, fit: plan.fit })),
  market: "El 30 de diciembre de 2026 buscamos páginas web en Arequipa en Google y encontramos tres proveedores que anuncian su precio: uno ofrece landing desde US$100 y web corporativa desde US$400; otro, web de una sola página desde S/450 y corporativa desde S/850; y el tercero, páginas para emprendedores y pequeñas empresas desde S/850. Lo que incluye cada uno varía, así que pide siempre la cotización por escrito.",
  examples: [
    { title: "Una barbería con 6 servicios", detail: `Le alcanza con Express: ${formatPrice(express.min)}. Cada servicio lleva su foto y su botón de WhatsApp.` },
    { title: "Un consultorio con 25 servicios", detail: `Negocio incluye 20. Los 5 adicionales cuestan S/10 cada uno: ${formatPrice(business.min)} + S/50 = ${formatPrice(business.min + 50)}.` },
    { title: "Una pastelería con 45 productos", detail: `Catálogo incluye 40. Los 5 adicionales cuestan S/20 cada uno: ${formatPrice(catalog.min)} + S/100 = ${formatPrice(catalog.min + 100)}.` },
  ],
  apart: [
    "Dominio y hosting: los contratas a tu nombre, por tu seguridad. Te asesoramos para conseguir el mejor precio.",
    "Producto o servicio adicional: S/10 por ítem en Express y Negocio, S/20 en Catálogo y Tienda.",
    "Actualización después de publicar: S/15 por ítem.",
    "Mantenimiento, si lo quieres: S/80 al mes, con hasta 5 actualizaciones.",
  ],
  questions: [
    "¿El precio es final o se suma IGV?",
    "¿El dominio y el hosting quedan a mi nombre?",
    "¿Cuántos productos o servicios incluye, y cuánto cuesta cada uno adicional?",
    "¿Cuántas rondas de cambios tengo?",
    "¿Desde qué día se cuenta el plazo de entrega?",
    "¿Cuánto cuesta actualizar la web después?",
  ],
  payment: "En Zebware pagas 50% al empezar y 50% antes de publicar, por Yape, Plin o transferencia bancaria. El plazo se cuenta desde el adelanto y la entrega de todo tu material.",
};

export const priceGuideMeta: PageMeta = {
  title: "¿Cuánto cuesta una página web en Arequipa? | Zebware",
  description: `Precios de páginas web en Arequipa: ${formatPrice(express.min)}, ${formatPrice(business.min)} y ${formatPrice(catalog.min)}, precio final. Qué incluye cada plan, qué se paga aparte y qué preguntar antes de contratar.`,
  path: GUIDE_PRICE_PATH,
  image: `${SITE_URL}/og/paginas-web.jpg`,
  imageAlt: "Páginas web para tu negocio, de Zebware",
};
