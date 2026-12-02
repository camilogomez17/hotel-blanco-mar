import Link from "next/link";
import { PolicyDetails, ServicesGrid, StayTimes } from "./GuestInformation";
import HotelMap from "./HotelMapLoader";
import { RoomCards } from "./RoomCards";
import { address, bookingUrl, copy, directions, rooms } from "../data/hotel";
import { hotelName, siteRoutes, type Language } from "../data/site-routes";

export default function HotelHome({ language }: { language: Language }) {
  const text = copy[language];
  const en = language === "en";
  return (
    <main className="hotel-home">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow light">{hotelName}</p>
          <h1>{text.hero}</h1>
          <p className="hero-copy">{text.description}</p>
          <a className="button button-light" href={bookingUrl}>{text.booking}</a>
        </div>
      </section>
      <aside className="bg-white" aria-label={en ? "Stay at a glance" : "Información de la estadía"}>
        <div className="section-wrap grid items-center gap-5 py-4 md:grid-cols-2">
          <a className="text-link mt-0 w-fit" href={directions}>{address} <span aria-hidden="true">↗</span></a>
          <StayTimes language={language} />
        </div>
      </aside>
      <div className="section-wrap content-section grid items-start gap-8 md:grid-cols-2">
        <section className="filmstrip-intro">
          <h2>{hotelName}</h2>
          <p>{text.location}</p>
          <Link className="text-link" href={siteRoutes.location[language]}>{siteRoutes.location.labels[language]}</Link>
        </section>
        <section className="home-services">
          <h2>{en ? "Hotel amenities" : "Servicios del hotel"}</h2>
          <ServicesGrid language={language} />
        </section>
      </div>
      <section className="bg-white">
        <div className="section-wrap content-section">
          <h2>{siteRoutes.rooms.labels[language]}</h2>
          <p>{text.roomFeatures}</p>
          <RoomCards language={language} choices={rooms} preview />
        </div>
      </section>
      <section className="section-wrap content-section">
        <h2>{siteRoutes.policies.labels[language]}</h2>
        <PolicyDetails language={language} />
        <Link className="text-link" href={siteRoutes.policies[language]}>{en ? "View all hotel policies" : "Ver todas las políticas"}</Link>
      </section>
      <section className="bg-white">
        <div className="section-wrap content-section location-layout">
          <div className="location-copy">
            <h2>{siteRoutes.location.labels[language]}</h2>
            <p>{address}</p>
            <Link className="text-link" href={siteRoutes.location[language]}>
              {en ? "Explore the area" : "Explorar los alrededores"}
            </Link>
          </div>
          <HotelMap language={language} />
        </div>
      </section>
    </main>
  );
}
