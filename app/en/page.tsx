"use client";

import BlueThreeBenefits from "../components/BlueThreeBenefits";
import HomeFaq from "../components/HomeFaq";
import TouristGuide from "../components/TouristGuide";

import { useState } from "react";
import { ServicesGrid } from "./components/ServicesGrid";
import PolicyTabs from "../components/PolicyTabs";

import HomeRoomCards from "../components/HomeRoomCards";
import Image from "next/image";
import { getHomePhotos } from "../data/gallery";

const photos = getHomePhotos("en");

const tripAdvisor = "https://www.booking.com/hotel/co/caribe-mar.html"

<<<<<<< HEAD
function BookingLinks({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? "booking-links compact" : "booking-links"}>
    <a className="button button-dark" href={tripAdvisor} target="_blank" rel="noreferrer">Book on Booking.com <span>↗</span></a>
    <a className="button button-outline" href={"https://www.booking.com/hotel/co/caribe-mar.html"} target="_blank" rel="noreferrer">Contact the hotel <span>↗</span></a>
  </div>;
}
=======
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354

export default function Home() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [utilityTab, setUtilityTab] = useState<"reviews" | "contact" | "arrival">("reviews");
  const previous = () => setActive((current) => (current - 1 + photos.length) % photos.length);
  const next = () => setActive((current) => (current + 1) % photos.length);

  return (
    <main id="inicio" className="hotel-home">
      <section className="filmstrip-hero" id="galeria" aria-label="Hotel photo gallery">
        <div className="filmstrip-frame">
          <div className="filmstrip-track">
            {[-1, 0, 1].map((offset) => {
              const index = (active + offset + photos.length) % photos.length;
              const photo = photos[index];
<<<<<<< HEAD
              return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => offset < 0 ? previous() : offset > 0 ? next() : setShowAll(!showAll)} aria-label={offset === 0 ? `Show featured photos: ${photo.name}` : `View photo: ${photo.name}`}>
                <Image width={photo.width} height={photo.height} src={photo.src} alt="" sizes="(max-width: 480px) 86vw, (max-width: 800px) 78vw, (max-width: 1097px) 70vw, 768px" loading={offset === 0 ? "eager" : "lazy"} />
=======
              return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => offset < 0 ? previous() : offset > 0 ? next() : setShowAll(!showAll)} aria-label={offset === 0 ? "View all photos" : `View photo: ${photo.title}`}>
                <Image width={1200} height={800} src={photo.src} alt={photo.alt} sizes="(max-width: 480px) 86vw, (max-width: 800px) 78vw, (max-width: 1097px) 70vw, 768px" fetchPriority={active === 0 && offset === 0 ? "high" : undefined} loading={offset === 0 ? "eager" : "lazy"} />
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
              </button>;
            })}
          </div>
          <button className="filmstrip-arrow filmstrip-prev" type="button" onClick={previous} aria-label="Previous photo">‹</button>
          <button className="filmstrip-arrow filmstrip-next" type="button" onClick={next} aria-label="Next photo">›</button>
          <button className="filmstrip-count" type="button" onClick={() => setShowAll(!showAll)} aria-label="Show featured photos">{active + 1}/{photos.length}</button>
        </div>
        {showAll && <div className="filmstrip-thumbnails" aria-label="All photos">
<<<<<<< HEAD
          {photos.map((photo, index) => <button key={photo.src} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-label={`Seleccionar ${photo.name}`}><Image width={photo.width} height={photo.height} src={photo.src} alt="" sizes="(max-width: 800px) 50vw, 270px" loading="lazy" /></button>)}
=======
          {photos.map((photo, index) => <button key={photo.src} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-label={`Select ${photo.title}`}><Image width={1200} height={800} src={photo.src} alt="" sizes="(max-width: 800px) 50vw, (max-width: 1120px) 25vw, 270px" loading="lazy" /></button>)}
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
        </div>}
      </section>

      <aside className="hotel-utility-rail" aria-label="Hotel information and contact">
        <div className="hotel-utility-inner">
          <div className="utility-reviews">
<<<<<<< HEAD
            <div className="tripadvisor-brand" aria-label="Booking.com">
              <svg className="tripadvisor-owl" viewBox="0 0 48 32" role="img" aria-label="Logotipo de Booking.com">
=======
            <div className="tripadvisor-brand" aria-label="Tripadvisor">
              <svg className="tripadvisor-owl" viewBox="0 0 48 32" role="img" aria-label="Tripadvisor logo">
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
                <path d="M6 9 1 6l9-1C17 1 31 1 38 5l9 1-5 3c2 3 3 6 3 10a12 12 0 0 1-21 8A12 12 0 0 1 3 19c0-4 1-7 3-10Z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"/>
                <circle cx="15" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                <circle cx="33" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                <circle cx="15" cy="18" r="3" fill="currentColor"/>
                <circle cx="33" cy="18" r="3" fill="currentColor"/>
                <path d="m21 26 3 4 3-4" fill="#ffca31" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <strong>Booking.com</strong>
            </div>
            <div className="tripadvisor-score" aria-label="Booking.com">
              <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span>
              <strong>↗</strong>
            </div>
            <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Read reviews ↗</a>
          </div>
          <div className="utility-contact">
            <div><strong>Call</strong><a href="tel:+573122321441">+57 312 232 1441</a></div>
            <div><strong>Email</strong><a href="mailto:luchob53@gmail.com">luchob53@gmail.com</a></div>
          </div>
          <div className="utility-times">
            <div><strong>Check-in</strong><span>3:00 p. m.</span></div>
            <span className="utility-time-arrow" aria-hidden="true">→</span>
            <div><strong>Check-out</strong><span>1:00 p. m.</span></div>
          </div>
        </div>
      </aside>

      <div className="hotel-utility-mobile" aria-label="Hotel information">
        <div className="hotel-utility-tabs" role="tablist" aria-label="Quick information">
          <button type="button" role="tab" id="utility-tab-reviews" aria-controls="utility-panel-reviews" aria-selected={utilityTab === "reviews"} className={utilityTab === "reviews" ? "is-active" : ""} onClick={() => setUtilityTab("reviews")}><span aria-hidden="true">☆</span>Reviews</button>
          <button type="button" role="tab" id="utility-tab-contact" aria-controls="utility-panel-contact" aria-selected={utilityTab === "contact"} className={utilityTab === "contact" ? "is-active" : ""} onClick={() => setUtilityTab("contact")}><span aria-hidden="true">☎</span>Contact</button>
          <button type="button" role="tab" id="utility-tab-arrival" aria-controls="utility-panel-arrival" aria-selected={utilityTab === "arrival"} className={utilityTab === "arrival" ? "is-active" : ""} onClick={() => setUtilityTab("arrival")}><span aria-hidden="true">◷</span>Hours</button>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-reviews" role="tabpanel" aria-labelledby="utility-tab-reviews" hidden={utilityTab !== "reviews"}>
          <div className="utility-mobile-reviews"><strong>Booking.com</strong><span className="tripadvisor-circles" aria-label="Booking.com"><i/><i/><i/><i/><i/></span><strong>↗</strong><a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Read reviews ↗</a></div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-contact" role="tabpanel" aria-labelledby="utility-tab-contact" hidden={utilityTab !== "contact"}>
          <div className="utility-mobile-contact"><a href="tel:+573122321441">Call: +57 312 232 1441</a><a href="mailto:luchob53@gmail.com">luchob53@gmail.com</a></div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-arrival" role="tabpanel" aria-labelledby="utility-tab-arrival" hidden={utilityTab !== "arrival"}>
          <div className="utility-mobile-times"><span><strong>Check-in</strong> 3:00 p. m.</span><span aria-hidden="true">→</span><span><strong>Check-out</strong> 1:00 p. m.</span></div>
        </div>
      </div>

      <div className="hotel-overview-split">
      <div className="hotel-overview-info">
      <section className="filmstrip-intro" aria-label="About Blanco Mar Hotel">
        <h2>Blanco Mar Hotel</h2>
        <p>Blanco Mar Hotel is near the beach in El Rodadero, Santa Marta. Rooms have air conditioning, a private bathroom, and a flat-screen TV.</p><div className="home-intro-actions"><a className="button button-dark" href="/en/rooms">Explore rooms</a><a className="button button-outline" href="/en/location">View location</a></div>
      </section>

      </div>
      <section className="services-section" id="servicios"><ServicesGrid /></section>
      </div>

<<<<<<< HEAD
      <section className="intro section-wrap">
        <div className="intro-label"><span className="rule" /> BLANCO MAR HOTEL</div>
        <div className="intro-copy">
          <h1>Discover El Rodadero.<br/><em>Relax</em> at Blanco Mar Hotel.</h1>
          <div>
            <p className="lead">Stay near the beach in El Rodadero, Santa Marta.</p>
            <p>Blanco Mar Hotel is an ideal starting point for exploring the city and its surroundings. Discover our rooms and amenities, and contact the hotel directly to plan your stay.</p>
            <BookingLinks />
          </div>
        </div>
        <div className="hotel-facts">
          <div><span>CHECK-IN</span><strong>3:00 p. m.</strong></div>
          <div><span>CHECK-OUT</span><strong>1:00 p. m.</strong></div>
          <div><span>LOCATION</span><strong>El Rodadero · Santa Marta</strong></div>
          <div><span>BOOKINGS</span><strong><a href={tripAdvisor} target="_blank" rel="noreferrer">Booking.com ↗</a></strong></div>
        </div>
      </section>
=======
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354

      <HomeRoomCards language="en" />

      <BlueThreeBenefits language="en" />

      <section className="home-policies-section section-wrap" id="politicas">
        <div className="section-heading"><h2>Policies</h2></div>
        <PolicyTabs language="en" />
        <div className="home-policies-more"><a className="button button-dark" href="/en/policies">View all policies</a></div>
      </section>

      <TouristGuide variant="home" language="en" />
      <HomeFaq language="en" />

    </main>
  );
}
