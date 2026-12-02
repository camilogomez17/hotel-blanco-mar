import HotelMap from "./HotelMapLoader";
import { address, copy, directions, landmarks } from "../data/hotel";
import type { Language } from "../data/site-routes";

export default function HotelLocation({ language }: { language: Language }) {
  const text = copy[language];
  const en = language === "en";
  return (
    <main className="hotel-location-page">
      <header className="section-wrap page-heading text-center">
        <h1>{en ? "Location and transportation" : "Ubicación y transporte"}</h1>
      </header>
      <section className="section-wrap content-section">
        <HotelMap language={language} />
        <div className="mt-6">
          <p>{text.location}</p>
          <p className="location-address">{address}</p>
          <a className="text-link" href={directions}>{text.directions} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_2fr]">
          <section className="border border-(--line) bg-(--surface) p-5">
            <h2>{en ? "Parking" : "Estacionamiento"}</h2>
            <p>{en ? "The hotel lists parking among its amenities." : "El hotel incluye estacionamiento en su lista de servicios."}</p>
          </section>
          <section className="border border-(--line) p-5">
            <h2>{text.nearby}</h2>
            <p>{text.approximate}</p>
            <dl className="nearby-list">
              {landmarks.map(place => (
                <div key={place.es}><dt>{place[language]}</dt><dd>{place.distance}</dd></div>
              ))}
            </dl>
          </section>
        </div>
      </section>
    </main>
  );
}
