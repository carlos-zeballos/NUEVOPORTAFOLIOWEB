import type { MouseEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "../../components/ui/brand-logo";
import { ContactIcons } from "../../components/ContactIcons";
import { guides, type Guide } from "../../content/guides";
import { contact } from "../../content/site";
import { usePageTransition } from "../../hooks/usePageTransition";
import { HOME_PATH, PROFILE_PATH, servicePath } from "../../lib/router";
import { absoluteUrl, BUSINESS_ID, jsonLd, SITE_URL, usePageMeta, WEBSITE_ID } from "../../lib/seo";
import "../../components/sections/cases-section.css";
import "../service/service.css";
import "./guide.css";

const guideSchema = ({ service, title, accent, label, published, meta }: Guide, url: string) => jsonLd({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: `${title} ${accent}`,
      description: meta.description,
      image: meta.image,
      datePublished: published,
      dateModified: published,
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
        { "@type": "ListItem", position: 2, name: service.title, item: absoluteUrl(servicePath(service.slug)) },
        { "@type": "ListItem", position: 3, name: label, item: url },
      ],
    },
  ],
});

export function GuidePage({ guide }: { guide: Guide }) {
  const others = guides.filter((item) => item !== guide);
  const { navigateTo, isTransitioning } = usePageTransition();
  const servicePage = servicePath(guide.service.slug);
  usePageMeta(guide.meta);

  const link = (path: string, target?: string) => ({
    href: `${path}${target ?? ""}`,
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      if (!isTransitioning) navigateTo(path, target ? { target } : undefined);
    },
  });

  return (
    <div className="sv-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: guideSchema(guide, absoluteUrl(guide.meta.path)) }} />
      <header className="sv-nav is-solid">
        <a {...link(HOME_PATH)} className="sv-nav-logo" aria-label="Zebware, inicio"><BrandLogo className="h-[26px] sm:h-[30px]" /></a>
        <a {...link(servicePage)} className="sv-nav-back"><ArrowLeft aria-hidden="true" />{guide.service.title}</a>
      </header>
      <main>
        <article className="gd">
          <p className="sv-kicker"><span />{guide.kicker}</p>
          <h1 className="zc-title gd-title">{guide.title} <em>{guide.accent}</em></h1>
          <p className="gd-answer">{guide.answer}</p>
          <p className="gd-byline">Por <a {...link(PROFILE_PATH)}>Carlos Zeballos</a>, fundador de Zebware · <time dateTime={guide.published}>{guide.publishedLabel}</time></p>

          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.text && <p>{section.text}</p>}
              {section.plans && (
                <>
                  <ul className="gd-plans">
                    {section.plans.map((plan) => (
                      <li key={plan.name}>
                        <h3>{plan.name}</h3>
                        <strong>{plan.price}</strong>
                        <p>{plan.fit}</p>
                        <small>{plan.time}</small>
                      </li>
                    ))}
                  </ul>
                  <p><a className="zc-button" {...link(servicePage, "#planes")}>Ver todo lo que incluye <span aria-hidden="true">→</span></a></p>
                </>
              )}
              {section.list && <dl className="gd-list">{section.list.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}</dl>}
              {section.bullets && <ul className="gd-bullets">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              {section.links && <ul className="gd-bullets">{section.links.map((item) => <li key={item.href}><a href={item.href} target="_blank" rel="noreferrer">{item.label}</a></li>)}</ul>}
              {section.table && (
                <>
                  <table className="gd-table">
                    <caption className="sr-only">{section.table.caption}</caption>
                    <thead><tr>{section.table.head.map((cell) => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>
                    <tbody>
                      {section.table.rows.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}
                    </tbody>
                  </table>
                  {section.table.note && <p className="gd-note">{section.table.note}</p>}
                </>
              )}
              {section.figure && (
                <figure className="gd-figure">
                  <img src={section.figure.image} alt={section.figure.alt} loading="lazy" decoding="async" />
                  <figcaption><a href={section.figure.link} target="_blank" rel="noreferrer">{section.figure.linkLabel} <span aria-hidden="true">→</span></a></figcaption>
                </figure>
              )}
            </section>
          ))}

          <div className="gd-cta" data-wa-zone>
            <p>{guide.cta}</p>
            <a className="zc-button sv-button-solid" href={guide.whatsapp} target="_blank" rel="noreferrer" data-track={`${guide.kicker}: Cotizar`}>Cotizar por WhatsApp <span aria-hidden="true">→</span></a>
          </div>
          {others.length > 0 && (
            <nav aria-labelledby="gd-more">
              <h2 id="gd-more">Otras guías</h2>
              <ul className="gd-bullets">{others.map((item) => <li key={item.meta.path}><a {...link(item.meta.path)}>{item.label}</a></li>)}</ul>
            </nav>
          )}
        </article>
      </main>
      <footer className="sv-footer">
        <BrandLogo className="h-[22px]" />
        <span className="sv-footer-contact">{contact.city}<ContactIcons className="sv-footer-icons" iconClassName="h-4 w-4" /></span>
      </footer>
    </div>
  );
}
