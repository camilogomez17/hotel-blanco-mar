import { PolicyDetails, ServicesGrid, StayTimes } from "../../components/GuestInformation";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("information", "en");

export default function Page() {
  return (
    <main className="services-page">
      <header className="services-page-banner">
        <div className="section-wrap">
          <h1>Hotel Information</h1>
          <p>Explore amenities available during your stay.</p>
        </div>
      </header>
      <section className="section-wrap content-section guest-details">
        <section>
          <h2>Hotel amenities</h2>
          <ServicesGrid language="en" />
        </section>
        <section>
          <h2>Arrival and departure</h2>
          <StayTimes language="en" />
        </section>
        <section>
          <h2>House rules</h2>
          <PolicyDetails language="en" />
        </section>
      </section>
    </main>
  );
}
