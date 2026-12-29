import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "../../components/ui/whatsapp-icon";

type Message = { from: "client" | "bot"; text: string };

/** Fictional conversations; the caption under the phone says so. */
const scenarios: { label: string; messages: Message[] }[] = [
  {
    label: "Restaurante",
    messages: [
      { from: "client", text: "Hola, ¿tienen mesa para hoy?" },
      { from: "bot", text: "¡Hola! Sí. ¿Para cuántas personas y a qué hora?" },
      { from: "client", text: "4 personas, 8 p.m." },
      { from: "bot", text: "Listo: mesa para 4 hoy a las 8 p.m. ¿A nombre de quién la reservo?" },
      { from: "client", text: "Lucía" },
      { from: "bot", text: "Reserva confirmada, Lucía. ¿Quieres que te envíe la carta?" },
    ],
  },
  {
    label: "Clínica",
    messages: [
      { from: "client", text: "Buenas noches, quiero una cita dental" },
      { from: "bot", text: "¡Buenas noches! Mañana hay turno a las 10 a.m. y a las 4 p.m. ¿Cuál prefieres?" },
      { from: "client", text: "4 p.m. Tengo mucho dolor" },
      { from: "bot", text: "Aparté el turno de las 4 p.m. Como tienes dolor, le aviso ahora a una persona del equipo para que te escriba." },
    ],
  },
  {
    label: "Tienda",
    messages: [
      { from: "client", text: "¿Tienen la casaca negra en M?" },
      { from: "bot", text: "Sí, queda en talla M. ¿La recoges en tienda o te la enviamos?" },
      { from: "client", text: "Envío, por favor" },
      { from: "bot", text: "Perfecto. Pásame tu nombre y dirección, y preparo tu pedido." },
    ],
  },
];

export function ChatDemo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(1);
  const [inView, setInView] = useState(false);
  const { messages } = scenarios[active];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(messages.length);
      return;
    }
    if (!inView || shown >= messages.length) return;
    const timer = window.setTimeout(() => setShown(shown + 1), messages[shown].from === "bot" ? 1500 : 1100);
    return () => window.clearTimeout(timer);
  }, [inView, shown, messages]);

  const choose = (index: number) => {
    setActive(index);
    setShown(1);
  };

  return (
    <div ref={rootRef} className="sv-chat">
      <div className="sv-chat-tabs" role="group" aria-label="Elige un rubro">
        {scenarios.map((scenario, index) => (
          <button key={scenario.label} type="button" aria-pressed={index === active} onClick={() => choose(index)}>{scenario.label}</button>
        ))}
      </div>
      <div className="sv-chat-phone">
        <p className="sv-chat-head"><WhatsAppIcon aria-hidden="true" /><span><strong>Asistente de tu negocio</strong><small>Responde las 24 horas</small></span></p>
        {/* Every message is always in the layout, so the phone never changes size while they appear. */}
        <ul className="sv-chat-list" key={active}>
          {messages.map((message, index) => {
            const state = index < shown ? "is-shown" : index === shown && message.from === "bot" ? "is-typing" : "";
            return (
              <li key={message.text} className={`is-${message.from} ${state}`}>
                <span className="sr-only">{message.from === "bot" ? "Asistente: " : "Cliente: "}</span>
                <span className="sv-chat-text">{message.text}</span>
                <span className="sv-chat-dots" aria-hidden="true"><i /><i /><i /></span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="sv-chat-note">Conversación de ejemplo</p>
    </div>
  );
}
