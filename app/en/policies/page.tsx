import { PolicyDetails, StayTimes } from "../../components/GuestInformation";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("policies", "en");

export default function Page() {
  return (
    <main className="template-page">
      <header className="template-page-hero">
        <div className="section-wrap">
          <h1>Hotel policies</h1>
          <p>Plan your arrival and departure.</p>
        </div>
      </header>
      <section className="section-wrap content-section guest-details">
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
