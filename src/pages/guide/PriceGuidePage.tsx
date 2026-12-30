import type { MouseEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "../../components/ui/brand-logo";
import { ContactIcons } from "../../components/ContactIcons";
import { priceGuide, priceGuideMeta } from "../../content/guides";
import { contact } from "../../content/site";
import { usePageTransition } from "../../hooks/usePageTransition";
import { HOME_PATH, PROFILE_PATH, servicePath } from "../../lib/router";
import { absoluteUrl, BUSINESS_ID, jsonLd, SITE_URL, usePageMeta, WEBSITE_ID } from "../../lib/seo";
import "../../components/sections/cases-section.css";
import "../service/service.css";
import "./guide.css";

const url = absoluteUrl(priceGuideMeta.path);
const webPath = servicePath("paginas-web");

const schema = jsonLd({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: `${priceGuide.title} ${priceGuide.accent}`,
      description: priceGuideMeta.description,
      image: priceGuideMeta.image,
      datePublished: priceGuide.published,
      dateModified: priceGuide.published,
      inLanguage: "es-PE",
      mainEntityOfPage: url,
      isPartOf: { "@id": WEBSITE_ID },
      author: { "@type": "Person", "@id": `${SITE_URL}${PROFILE_PATH}#person`, name: "Carlos Zeballos", url: `${SITE_URL}${PROFILE_PATH}` },
      publisher: { "@id": BUSINESS_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Páginas web", item: absoluteUrl(webPath) },
        { "@type": "ListItem", position: 3, name: "Cuánto cuesta en Arequipa", item: url },
      ],
    },
  ],
});

export function PriceGuidePage() {
  const { navigateTo, isTransitioning } = usePageTransition();
  usePageMeta(priceGuideMeta);

  const link = (path: string, target?: string) => ({
    href: `${path}${target ?? ""}`,
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      if (!isTransitioning) navigateTo(path, target ? { target } : undefined);
    },
  });

  return (
    <div className="sv-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <header className="sv-nav is-solid">
        <a {...link(HOME_PATH)} className="sv-nav-logo" aria-label="Zebware, inicio"><BrandLogo className="h-[26px] sm:h-[30px]" /></a>
        <a {...link(webPath)} className="sv-nav-back"><ArrowLeft aria-hidden="true" />Páginas web</a>
      </header>
      <main>
        <article className="gd">
          <p className="sv-kicker"><span />Guía de precios</p>
          <h1 className="zc-title gd-title">{priceGuide.title} <em>{priceGuide.accent}</em></h1>
          <p className="gd-answer">{priceGuide.answer}</p>
          <p className="gd-byline">Por <a {...link(PROFILE_PATH)}>Carlos Zeballos</a>, fundador de Zebware · <time dateTime={priceGuide.published}>{priceGuide.publishedLabel}</time></p>

          <h2>Precios por plan</h2>
          <ul className="gd-plans">
            {priceGuide.plans.map((plan) => (
              <li key={plan.name}>
                <h3>{plan.name}</h3>
                <strong>{plan.price}</strong>
                <p>{plan.fit}</p>
                <small>{plan.time}</small>
              </li>
            ))}
          </ul>
          <p><a className="zc-button" {...link(webPath, "#planes")}>Ver todo lo que incluye <span aria-hidden="true">→</span></a></p>

          <h2>Tres ejemplos con números</h2>
          <dl className="gd-list">
            {priceGuide.examples.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}
          </dl>

          <h2>Qué se paga aparte</h2>
          <ul className="gd-bullets">{priceGuide.apart.map((item) => <li key={item}>{item}</li>)}</ul>

          <h2>Cuánto cobran otros en Arequipa</h2>
          <p>{priceGuide.market}</p>

          <h2>Qué preguntar antes de contratar</h2>
          <ul className="gd-bullets">{priceGuide.questions.map((item) => <li key={item}>{item}</li>)}</ul>

          <h2>Cómo se paga</h2>
          <p>{priceGuide.payment}</p>

          <div className="gd-cta" data-wa-zone>
            <p>Cuéntanos qué vendes y te decimos qué plan te conviene.</p>
            <a className="zc-button sv-button-solid" href={contact.whatsappWeb} target="_blank" rel="noreferrer" data-track="Guía de precios: Cotizar">Cotizar por WhatsApp <span aria-hidden="true">→</span></a>
          </div>
        </article>
      </main>
      <footer className="sv-footer">
        <BrandLogo className="h-[22px]" />
        <span className="sv-footer-contact">{contact.city}<ContactIcons className="sv-footer-icons" iconClassName="h-4 w-4" /></span>
      </footer>
    </div>
  );
}
