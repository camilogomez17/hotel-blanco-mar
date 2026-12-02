import { PolicyDetails, StayTimes } from "../../components/GuestInformation";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("policies", "es");

export default function Page() {
  return (
    <main className="template-page">
      <header className="template-page-hero">
        <div className="section-wrap">
          <h1>Políticas del hotel</h1>
          <p>Planea tu llegada y salida.</p>
        </div>
      </header>
      <section className="section-wrap content-section guest-details">
        <section>
          <h2>Llegada y salida</h2>
          <StayTimes language="es" />
        </section>
        <section>
          <h2>Normas del alojamiento</h2>
          <PolicyDetails language="es" />
        </section>
      </section>
    </main>
  );
}
