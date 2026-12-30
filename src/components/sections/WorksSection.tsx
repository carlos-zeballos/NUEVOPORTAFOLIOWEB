import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Word, revealWords, wordsHidden } from "../motion/title-motion";
import { CaseDevice } from "../ui/case-device";
import { featuredWorks } from "../../content/services";
import { servicePath } from "../../lib/router";
import { usePageTransition } from "../../hooks/usePageTransition";
import "./cases-section.css";
import "./WorksSection.css";

gsap.registerPlugin(ScrollTrigger);

const webPath = servicePath("paginas-web");

export function WorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { navigateTo, isTransitioning } = usePageTransition();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const words = section.querySelectorAll("[data-word]");
      gsap.set(words, wordsHidden);
      gsap.set("[data-work]", { autoAlpha: 0, y: 28 });
      ScrollTrigger.create({
        trigger: section,
        start: "top 80%",
        once: true,
        onEnter: () => {
          revealWords(words);
          gsap.to("[data-work]", { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", delay: 0.1 });
        },
      });
    }, section);
    return () => context.revert();
  }, []);

  const openExamples = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (!isTransitioning) navigateTo(webPath, { target: "#ejemplos" });
  };

  return (
    <section ref={sectionRef} id="trabajos" className="wk" aria-labelledby="wk-title">
      <div className="wk-head">
        <h2 id="wk-title" className="text-[clamp(2rem,4.4vw,4.4rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]">
          <Word>Trabajos</Word>{" "}<Word accent className="text-shine">reales</Word>
        </h2>
        <a className="zc-button" href={`${webPath}#ejemplos`} onClick={openExamples}>Ver más ejemplos <span aria-hidden="true">→</span></a>
      </div>
      <ul className="wk-list">
        {featuredWorks.map((work) => (
          <li key={work.name} className="wk-card" data-work>
            <div className="wk-device"><CaseDevice kind={work.device} image={work.image} host={work.host} name={work.name} alt={`${work.name}, ${work.descriptor}: proyecto de Zebware`} /></div>
            <h3>{work.name}<em>{work.descriptor}</em></h3>
            <p>{work.description}</p>
            {work.link && <a href={work.link} target="_blank" rel="noreferrer" aria-label={`Ver proyecto ${work.name}`}>Ver proyecto <span aria-hidden="true">→</span></a>}
          </li>
        ))}
      </ul>
    </section>
  );
}
