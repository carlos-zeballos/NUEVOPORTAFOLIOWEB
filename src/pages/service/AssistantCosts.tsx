import { Check } from "lucide-react";
import { assistantMaintenance, providerCosts } from "../../content/assistants";

/** Optional maintenance plans and the monthly spend the client pays to Meta and other providers. */
export function AssistantCosts() {
  const { plans, monthly, review, conditions } = assistantMaintenance;
  return (
    <>
      <section id="mantenimiento" className="sv-care" aria-labelledby="sv-care-title" data-sv-reveal>
        <div className="sv-comparison-head">
          <h3 id="sv-care-title">Mantenimiento opcional</h3>
          <p>Tu asistente funciona sin contratarlo. Con un plan, mantenemos al día la información con la que responde.</p>
        </div>
        <table className="sv-care-table">
          <caption className="sr-only">Precios de los planes de mantenimiento</caption>
          <thead><tr><th scope="col">Plan</th><th scope="col">Informativo, Comercial o Reservas</th><th scope="col">Pedidos o Completo</th></tr></thead>
          <tbody>
            {plans.map((plan) => (
              <tr key={plan.term}>
                <th scope="row">{plan.term}<small>{plan.months}</small></th>
                {[plan.basic, plan.full].map((price) => <td key={price.total}><strong>{price.total}</strong><small>{price.detail}</small></td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="sv-care-lists">
          {[
            { title: "Mantenimiento mensual", lead: "Cuidamos que funcione.", items: monthly },
            { title: "Revisión constante, 2 veces al mes", lead: "Cuidamos que responda bien. En cada revisión:", items: review },
          ].map((block) => (
            <div key={block.title}>
              <h4>{block.title}</h4>
              <p>{block.lead}</p>
              <ul className="sv-plan-features">{block.items.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="sv-care-note">{conditions}</p>
      </section>
      <section className="sv-care" aria-labelledby="sv-spend-title" data-sv-reveal>
        <div className="sv-comparison-head">
          <h3 id="sv-spend-title">Meta, IA y servidor: aparte</h3>
          <p>Los pagas directo a cada proveedor, con tu tarjeta. Zebware no recibe ese dinero.</p>
        </div>
        <table className="sv-care-table">
          <caption className="sr-only">Gasto mensual estimado en proveedores</caption>
          <thead><tr><th scope="col">Conversaciones al mes</th><th scope="col">Gasto mensual estimado</th></tr></thead>
          <tbody>
            {providerCosts.rows.map((row) => <tr key={row.volume}><th scope="row">{row.volume}<small>{row.daily}</small></th><td><strong>{row.total}</strong></td></tr>)}
          </tbody>
        </table>
        <p className="sv-care-note">{providerCosts.note}</p>
      </section>
    </>
  );
}
