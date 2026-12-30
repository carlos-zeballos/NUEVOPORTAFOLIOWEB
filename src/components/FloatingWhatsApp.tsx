import { useEffect, useState } from "react";
import { onHeroRevealChange } from "./hero/heroSignals";
import { WhatsAppIcon } from "./ui/whatsapp-icon";

/** Scenes with their own contact action or corner hints, where the button would get in the way. */
const QUIET_ZONES = "#trabajemos, #contacto, #cotizar";
/** On phones it also hides while any of these is on screen: they already lead to WhatsApp. */
const PHONE_ZONES = "[data-wa-zone], #cotizar";
const phoneQuery = "(max-width: 768px)";

const onScreen = (zone: Element) => {
  const box = zone.getBoundingClientRect();
  return box.height > 0 && box.top < window.innerHeight && box.bottom > 0 && getComputedStyle(zone).visibility !== "hidden";
};

export function FloatingWhatsApp({ topic, showAfter }: { topic?: string; /** Viewport heights to scroll first. */ showAfter: number }) {
  const [visible, setVisible] = useState<boolean | null>(showAfter === 0 ? null : false);

  useEffect(() => {
    const update = () => {
      const height = window.innerHeight;
      const busy = Array.from(document.querySelectorAll(QUIET_ZONES)).some((zone) => {
        const box = zone.getBoundingClientRect();
        return box.top < height * 0.85 && box.bottom > height * 0.25;
      });
      const covered = window.matchMedia(phoneQuery).matches && Array.from(document.querySelectorAll(PHONE_ZONES)).some(onScreen);
      setVisible(window.scrollY >= height * showAfter && !busy && !covered);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // The first screen's buttons fade a moment after the scroll event.
    const offReveal = onHeroRevealChange(update);
    return () => {
      offReveal();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [showAfter]);

  const message = topic ? `Hola Zebware, quiero información sobre ${topic}` : "Hola Zebware, quiero cotizar un proyecto";
  return (
    <a
      href={`https://wa.me/51946691999?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      data-track="Botón flotante"
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 flex h-12 items-center gap-3 rounded-full bg-primary px-3 text-sm font-bold text-black shadow-[0_12px_40px_rgba(0,0,0,.6)] transition-[opacity,transform,visibility] duration-300 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white min-[769px]:h-14 min-[769px]:px-5 ${visible ? "" : visible === null ? "max-[768px]:invisible max-[768px]:opacity-0" : "invisible translate-y-4 opacity-0"}`}
    >
      <WhatsAppIcon className="h-6 w-6" aria-hidden="true" />
      <span className="hidden min-[769px]:inline">Escríbenos</span>
    </a>
  );
}
