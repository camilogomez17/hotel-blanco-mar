import { whatsapp } from "../data/hotel";
import { airportDistance, formatDrivingDistance, locationDescription, nearbyRoutes } from "../data/location";
import HotelMap from './HotelMapLoader'

import TouristGuide from "./TouristGuide";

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
              <div><dt>{en ? "Self-parking:" : "Estacionamiento propio:"}</dt><dd>{en ? "Complimentary" : "Gratuito"}</dd></div>
              <div><dt>{en ? "Valet parking:" : "Servicio de valet:"}</dt><dd>{en ? "Yes" : "Sí"}</dd></div>
              <div><dt>{en ? "EV charging:" : "Carga de vehículos eléctricos:"}</dt><dd>{en ? "No" : "No"}</dd></div>
              <div><dt>{en ? "Secured:" : "Seguridad:"}</dt><dd>{en ? "Yes" : "Sí"}</dd></div>
              <div><dt>{en ? "Covered:" : "Estacionamiento techado:"}</dt><dd>{en ? "Yes" : "Sí"}</dd></div>
              <div><dt>{en ? "In/out privileges:" : "Entradas y salidas:"}</dt><dd>{en ? "Yes" : "Sí"}</dd></div>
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
                  <strong>{en ? "Jorge Chávez International Airport (LIM)" : "Aeropuerto Internacional Jorge Chávez (LIM)"}</strong>
                </div>
              </div>
              <p>{formatDrivingDistance(airportDistance, language)} {en ? "by road to the passenger terminal (Av. Morales Duárez)" : "por carretera hasta el terminal de pasajeros (av. Morales Duárez)"}</p>
              <p>{en ? "Airport shuttle" : "Traslado al aeropuerto"}</p>
              <div className="hotel-location-airport-status">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <strong>{en ? "Available" : "Disponible"}</strong>
              </div>
              <p className="hotel-location-airport-note">{en ? "Available on request for an additional charge." : "Disponible a solicitud con cargo adicional."}</p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? "Arrange airport transfer ↗" : "Coordinar traslado ↗"}</a>
            </div>
          </div>
        </section>
        <section className="hotel-location-info-panel">
          <h2>{en ? "What's nearby" : "Lugares cercanos"}</h2>
          <div className="hotel-location-panel-body">
            <ul className="hotel-location-facts hotel-location-nearby">
              {nearbyRoutes.map(({ name, distance, minutes }) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{formatDrivingDistance(distance, language)} · {minutes} {en ? "min drive" : "min en auto"}</span>
                </li>
              ))}
            </ul>
            <p className="hotel-location-nearby-note">{en ? "Approximate driving distances and times from the hotel." : "Distancias y tiempos aproximados en auto desde el hotel."}</p>
          </div>
        </section>
      </div>
    </section>
    <TouristGuide language={language} />
    <section className="section-wrap hotel-location-info-panel">
      <h2>{en ? "Loma de Margareth hiking route" : "Ruta de senderismo Loma de Margareth"}</h2>
      <div className="hotel-location-panel-body">
        <p>{en ? "A recorded hiking route near Huerta Margaret, Huaral. Ask reception to confirm the access point and current trail conditions before departing." : "Ruta de senderismo registrada cerca de Huerta Margaret, Huaral. Consulta con recepción el punto de acceso y las condiciones actuales del sendero antes de salir."}</p>
        <p><a href="https://es.wikiloc.com/rutas-senderismo/loma-margareth-rutab-huaral-81837910" target="_blank" rel="noopener noreferrer">{en ? "View hiking route and trail map" : "Ver ruta de senderismo y mapa"} ↗</a></p>
        <p><a href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? "Ask reception for directions" : "Consultar cómo llegar con recepción"} ↗</a></p>
      </div>
    </section>
  </main>;
}
