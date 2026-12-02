import { whatsapp } from "../data/hotel";

export default function AdditionalPolicies({ language }: { language: "es" | "en" }) {
  const es = language === "es";
  return (
    <div className="hotel-policy-note">
      <div className="hotel-policy-accordion">
        <details open>
          <summary>{es ? "Daños y/o Perjuicios" : "Damage to hotel property"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>
              {es
                ? "Consulta al hotel sobre posibles cargos. "
                : "For questions about potential charges, contact the hotel. "}
              <strong>{es ? "IMPORTANTE:" : "IMPORTANT:"}</strong>{" "}
              {es
                ? "Confirma las políticas con recepción."
                : "Confirm hotel policies with reception."}
            </p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Cancelación" : "Cancellation"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "Las condiciones de cancelación pueden variar según la tarifa y las fechas de la reserva. Consulta tu confirmación para verificar las condiciones aplicables." : "Cancellation terms may vary by rate and reservation dates. Review your confirmation for the applicable terms."}</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">{es ? "Consultar con el hotel" : "Contact the hotel"}</a>
          </div>
        </details>
        <details open>
          <summary>{es ? "Entrada/Salida" : "Check-in/Check-out"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div><dt>{es ? "Edad mínima para registrarse" : "Minimum age to register"}</dt><dd>{es ? "18 años" : "18"}</dd></div>
              <div><dt>{es ? "Horario de entrada" : "Check-in time"}</dt><dd>{es ? "3:00 p. m." : "3:00 p.m."}</dd></div>
              <div><dt>{es ? "Horario de salida" : "Check-out time"}</dt><dd>{es ? "1:00 p. m." : "1:00 p.m."}</dd></div>
              <div><dt>{es ? "Cargo por salida anticipada" : "Early checkout fee"}</dt><dd>{es ? "Consulta con recepción." : "Check with reception."}</dd></div>
              <div><dt>{es ? "Cargo por salida tardía" : "Late checkout fee"}</dt><dd>{es ? "Consulta con recepción." : "Confirm with reception."}</dd></div>
            </dl>
          </div>
        </details>
        <details open>
          <summary>{es ? "Pago" : "Payment"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div>
                <dt>{es ? "Moneda" : "Currency"}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>{es ? "Pesos colombianos" : "Colombian pesos"}</li>
                    <li>{es ? "Consulta la moneda de pago" : "Confirm payment currency"}</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{es ? "Métodos de pago aceptados" : "Accepted payment methods"}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>{es ? "Consulta medios de pago con el hotel." : "Confirm payment methods with the hotel."}</li>


                    <li>{es ? "Efectivo" : "Cash"}</li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </details>
      </div>
    </div>
  );
}
