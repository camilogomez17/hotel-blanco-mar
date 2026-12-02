import { PolicyDetails, ServicesGrid, StayTimes } from "../../components/GuestInformation";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("information", "es");

export default function Page() {
  return (
    <main className="services-page">
      <header className="services-page-banner">
        <div className="section-wrap">
          <h1>Información del hotel</h1>
          <p>Conoce los servicios disponibles durante tu estadía.</p>
        </div>
      </header>
      <section className="section-wrap content-section guest-details">
        <section>
          <h2>Servicios del hotel</h2>
          <ServicesGrid language="es" />
        </section>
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
