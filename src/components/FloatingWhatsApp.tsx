import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./ui/whatsapp-icon";

/** Scenes with their own contact action or corner hints, where the button would get in the way. */
const QUIET_ZONES = "#trabajemos, #contacto, #cotizar";

export function FloatingWhatsApp({ topic, showAfter }: { topic?: string; /** Viewport heights to scroll first. */ showAfter: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const height = window.innerHeight;
      const busy = Array.from(document.querySelectorAll(QUIET_ZONES)).some((zone) => {
        const box = zone.getBoundingClientRect();
        return box.top < height * 0.85 && box.bottom > height * 0.25;
      });
      setVisible(window.scrollY > height * showAfter && !busy);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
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
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 flex h-14 items-center gap-3 rounded-full bg-primary px-4 text-sm font-bold text-black shadow-[0_12px_40px_rgba(0,0,0,.6)] transition-[opacity,transform,visibility] duration-300 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5 ${visible ? "" : "invisible translate-y-4 opacity-0"}`}
    >
      <WhatsAppIcon className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:inline">Escríbenos</span>
    </a>
  );
}
