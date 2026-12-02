import { address, bookingUrl, contactEmail, contactPhone, contactPhoneLink, copy, directions } from "../data/hotel";
import { siteRoutes, type Language } from "../data/site-routes";

export default function ContactOverview({ language }: { language: Language }) {
  const en = language === "en";
  const text = copy[language];

  return (
    <main>
      <header className="template-page-hero">
        <div className="section-wrap">
          <h1>{siteRoutes.contact.labels[language]}</h1>
        </div>
      </header>
      <section className="section-wrap content-section">
        <h2>{en ? "Hotel contact details" : "Datos de contacto del hotel"}</h2>
        <ul>
          <li><a className="text-link" href={contactPhoneLink}>{contactPhone}</a></li>
          <li><a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
          <li><a className="text-link" href={directions}>{address}</a></li>
        </ul>
        <a className="button button-dark mt-6" href={bookingUrl}>{text.booking}</a>
      </section>
    </main>
  );
}
