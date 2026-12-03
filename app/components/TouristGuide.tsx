"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { locationDescription } from "../data/location";
import { getTouristStops } from "../data/touristGuide";
import "./HotelMap.css";
import "./TouristGuide.css";

const TouristMap = dynamic(() => import("./TouristMap"), {
  ssr: false,
  loading: () => <div className="tourist-map-loading" aria-hidden="true" />,
});

export default function TouristGuide({ language, variant = "location" }: {
  language: "es" | "en";
  variant?: "home" | "location";
}) {
  const en = language === "en";
  const home = variant === "home";
  const stops = getTouristStops(language, !home);
  const headingId = home ? "home-location-heading" : "tourist-attractions";
  const heading = home
    ? (en ? "Location and transportation" : "Ubicación y transporte")
    : (en ? "Tourist locations" : "Lugares turísticos");
  const description = home ? locationDescription[language] : (en
    ? "Select a number on the map or find directions in the list."
    : "Selecciona un número en el mapa o consulta cómo llegar en la lista.");
  const [active, setActive] = useState<number | null>(null);
  const [requested, setRequested] = useState<{ number: number } | null>(null);

  function showOnMap(number: number) {
    setActive(number);
    setRequested({ number });
  }

  return (
    <section className={`section-wrap tourist-guide tourist-guide--${variant}`} aria-labelledby={headingId}>
      <h2 id={headingId} className={home ? "text-center" : undefined}>{heading}</h2>
      <p className={home ? "text-center" : undefined}>{description}</p>
      <div className="tourist-guide-layout">
        <div className="tourist-map-panel" role="region" aria-label={en ? "Interactive map of El Rodadero" : "Mapa interactivo de El Rodadero"}>
          <TouristMap stops={stops} en={en} requested={requested} onSelect={setActive} />
        </div>
        {!home && <ol className="tourist-stop-list" role="list">
          {stops.map(stop => (
            <li key={stop.number} className={active === stop.number ? "tourist-stop is-active" : "tourist-stop"}>
              <span className="tourist-number" style={{ backgroundColor: stop.color }} aria-hidden="true">{stop.number}</span>
              <div>
                <h3>{stop.name}</h3>
                <p>{stop.description}</p>
                {stop.address && <p>{stop.address}</p>}
                {stop.position && <button type="button" onClick={() => showOnMap(stop.number)} aria-pressed={active === stop.number}
                  aria-label={en ? `Show ${stop.name} on map` : `Ver ${stop.name} en el mapa`}>
                  {en ? "Show on map" : "Ver en el mapa"}
                </button>}
                {!stop.position && <p>{en ? "Map pin unavailable" : "Sin marcador en el mapa"}</p>}
                <a href={stop.directions} target="_blank" rel="noopener noreferrer">{en ? "Get directions ↗" : "Cómo llegar ↗"}</a>
              </div>
            </li>
          ))}
        </ol>}
      </div>
      {home && <div className="mt-6 flex justify-center"><a className="button button-dark" href={en ? "/en/location" : "/ubicacion"}>{en ? "Find attractions in Santa Marta" : "Descubre lugares turísticos en Santa Marta"}</a></div>}
    </section>
  );
}
