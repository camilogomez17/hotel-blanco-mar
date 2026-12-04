import { whatsapp } from "../data/hotel";
import { formatDrivingDistance, locationDescription, nearbyRoutes } from "../data/location";
import HotelMap from './HotelMapLoader'

import TouristGuide from "./TouristGuide";
import { hotelPosition } from "../data/touristGuide";

export default function HotelLocation({ language = "es" }: { language?: "es" | "en" }) {
  const en = language === "en";
  return <main className="hotel-location-page">
    <section className="section-wrap hotel-location-intro" style={{ textAlign: "center" }}>
      <h1>{en ? "Location and transportation" : "Ubicación y transporte"}</h1>
    </section>
    <section className="hotel-location-wide">
      <div className="hotel-map-frame"><HotelMap language={language} /></div>
      <p className="hotel-location-description">{locationDescription[language]}</p>
      <div className="hotel-location-info">
        <section className="hotel-location-info-panel">
          <h2>{en ? "Parking" : "Estacionamiento"}</h2>
          <div className="hotel-location-panel-body">
            <dl className="hotel-location-facts">
              <div><dt>{en ? "Self-parking:" : "Estacionamiento propio:"}</dt><dd>{en ? "Check with the hotel" : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? "Valet parking:" : "Servicio de valet:"}</dt><dd>{en ? "Check with the hotel" : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? "EV charging:" : "Carga de vehículos eléctricos:"}</dt><dd>{en ? "Check with the hotel" : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? "Secured:" : "Seguridad:"}</dt><dd>{en ? "Check with the hotel" : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? "Covered:" : "Estacionamiento techado:"}</dt><dd>{en ? "Check with the hotel" : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? "In/out privileges:" : "Entradas y salidas:"}</dt><dd>{en ? "Check with the hotel" : "Consulta con el hotel"}</dd></div>
            </dl>
          </div>
        </section>
        <section className="hotel-location-info-panel hotel-location-info-panel--base">
          <h2>{en ? "Airports" : "Aeropuertos"}</h2>
          <div className="hotel-location-panel-body">
            <div className="hotel-location-airport">
              <div className="hotel-location-airport-heading">
                <div className="hotel-location-airport-name">
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M21 3 3 10l7 3 3 8 8-18Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m10 13 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  <strong>{en ? "Simón Bolívar International Airport (SMR)" : "Aeropuerto Internacional Simón Bolívar (SMR)"}</strong>
                </div>
              </div>
              <p>Santa Marta, Colombia</p>
              <p>{en ? "Airport shuttle" : "Traslado al aeropuerto"}</p>
              <div className="hotel-location-airport-status">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <strong>{en ? "Check availability" : "Consulta disponibilidad"}</strong>
              </div>
              <p className="hotel-location-airport-note">{en ? "Ask the hotel about transportation options." : "Consulta las opciones de transporte con el hotel."}</p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? "Arrange airport transfer ↗" : "Coordinar traslado ↗"}</a>
            </div>
          </div>
        </section>
        <section className="hotel-location-info-panel">
          <h2>{en ? "What's nearby" : "Lugares cercanos"}</h2>
          <div className="hotel-location-panel-body">
            <ul className="hotel-location-facts hotel-location-nearby">
              {nearbyRoutes.map(({ name, distance }) => (
                <li key={name}>
<<<<<<< HEAD
                  <strong>{name}</strong>
                  <span>{formatDrivingDistance(distance, language)}</span>
=======
                  <div><strong>{name}</strong><a className="hotel-nearby-directions" href={`https://www.google.com/maps/dir/?api=1&origin=${hotelPosition.join(",")}&destination=${encodeURIComponent(name + ", Lima, Perú")}&travelmode=driving`} target="_blank" rel="noopener noreferrer">{en ? "Directions ↗" : "Cómo llegar ↗"}</a></div>
                  <span>{formatDrivingDistance(distance, language)} · {minutes} {en ? "min drive" : "min en auto"}</span>
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
                </li>
              ))}
            </ul>
            <p className="hotel-location-nearby-note">{en ? "Approximate distances from the hotel." : "Distancias aproximadas desde el hotel."}</p>
          </div>
        </section>
      </div>
    </section>
    <TouristGuide language={language} />
  </main>;
}
