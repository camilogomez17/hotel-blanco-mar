import { whatsapp } from "../data/hotel";
import HotelMap from './HotelMapLoader'

// Reference estimates supplied by the hotel tourist catalog; not live fares or travel times.
const attractions = [
  [
    "Plaza de Armas de Chancay",
    "Chancay Main Square",
    "Espacio público en el centro de Chancay, ideal para conocer la ciudad.",
    "A public square in central Chancay, ideal for exploring the town.",
    6,
    "2.4",
    "Gratis",
    "Free"
  ],
  [
    "Museo Municipal de Chancay",
    "Chancay Municipal Museum",
    "Inaugurado en 1991, exhibe más de dos mil piezas de la cultura Chancay y objetos de la Covadonga.",
    "Opened in 1991, it exhibits over two thousand Chancay cultural artifacts and objects from the Covadonga.",
    7,
    "2.8",
    "S/ 5",
    "S/ 5"
  ],
  [
    "Castillo de Chancay",
    "Chancay Castle",
    "Castillo cuya construcción comenzó en 1922 por iniciativa de Consuelo Amat y León, inspirado en sus viajes por Europa.",
    "Construction began in 1922 at the initiative of Consuelo Amat y León, inspired by her travels in Europe.",
    9,
    "4",
    "S/ 30–35",
    "S/ 30–35"
  ],
  [
    "Eco Truly Park",
    "Eco Truly Park",
    "Comunidad ecológica con casas cónicas de barro, yoga, meditación y alimentación vegetariana.",
    "An ecological community with conical earthen houses, yoga, meditation and vegetarian food.",
    20,
    "13",
    "S/ 15",
    "S/ 15"
  ],
  [
    "Hacienda Huando",
    "Huando Estate",
    "Antigua hacienda de Huaral conocida por sus naranjas, su capilla y un ficus de más de 200 años.",
    "A historic Huaral estate known for its oranges, chapel and a ficus over 200 years old.",
    26,
    "12",
    "S/ 5–10",
    "S/ 5–10"
  ],
  [
    "Loma de Margareth",
    "Margareth Hills",
    "Paisaje natural de Huerta Margareth, en Huaral, especialmente húmedo entre junio y agosto.",
    "A natural landscape in Huerta Margareth, Huaral, especially humid from June to August.",
    49,
    "23",
    "S/ 10",
    "S/ 10"
  ],
  [
    "Reserva Nacional de Lachay",
    "Lachay National Reserve",
    "Área natural protegida desde 1977, con aproximadamente 5.070 hectáreas y diversidad de aves y flora.",
    "A protected natural area since 1977, covering approximately 5,070 hectares with diverse birds and flora.",
    45,
    "30",
    "S/ 15",
    "S/ 15"
  ]
];

export default function HotelLocation({ language = "es" }: { language?: "es" | "en" }) {
  const en = language === "en";
  return <main className="hotel-location-page">
    <section className="section-wrap hotel-location-intro" style={{ textAlign: "center" }}>
      <h1>{en ? "Location and transportation" : "Ubicación y transporte"}</h1>
    </section>
    <section className="hotel-location-wide">
      <div className="hotel-map-frame"><HotelMap language={language} /></div>
      <p className="hotel-location-description">{en ? "Hotel BlueThree is located in Chancay, in the Buena Vista residential area near Las Tres Pirámides." : "Hotel BlueThree se encuentra en Chancay, en la zona residencial Buena Vista, cerca de Las Tres Pirámides."}</p>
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
              {[
                ["Castillo de Chancay", 9],
                ["Museo Municipal de Chancay", 7],
                ["Plaza de Armas de Chancay", 6],
                ["Playa Chorrillos", 16],
                ["Plaza de Armas de Huaral", 16],
                ["Eco Truly Park", 20],
              ].map(([name, minutes]) => <li key={name}><strong>{name}</strong><span>{en ? `${minutes} min drive` : `${minutes} min en auto`}</span></li>)}
            </ul>
            <p className="hotel-location-nearby-note">{en ? "Approximate driving times; traffic may affect travel." : "Tiempos aproximados en auto; pueden variar según el tráfico."}</p>
          </div>
        </section>
      </div>
    </section>
    {/* Tourist guide: catalog estimates, with directions from the hotel. */}
    <section className="section-wrap" aria-labelledby="tourist-attractions" style={{ paddingBlock: "48px" }}>
      <h2 id="tourist-attractions" style={{ color: "#173d56", fontWeight: 700, fontSize: "clamp(24px, 3vw, 32px)", marginBottom: 12 }}>{en ? "Tourist attractions near the hotel" : "Lugares turísticos cerca del hotel"}</h2>
      <p>{en ? "Discover Chancay and its surroundings by road from Hotel BlueThree." : "Descubra Chancay y sus alrededores por vía terrestre desde Hotel BlueThree."}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 24, marginTop: 24 }}>
        {attractions.map(([esName, enName, esDescription, enDescription, minutes, distance, esPrice, enPrice]) => (
          <article key={esName} style={{ background: "#f2f4f6", padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ color: "#173d56", fontWeight: 700, margin: 0 }}>{en ? enName : esName}</h3>
            <p style={{ margin: 0 }}>{en ? enDescription : esDescription}</p>
            <p style={{ margin: 0 }}><strong>{distance} km · {minutes} {en ? "min drive" : "min en auto"}</strong></p>
            <p style={{ margin: 0 }}>{en ? "Reference price: " : "Precio referencial: "}<strong>{en ? enPrice : esPrice}</strong></p>
            <a style={{ color: "#173d56", fontWeight: 700, textDecoration: "underline", marginTop: "auto" }} href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent("Hotel BlueThree Chancay Peru")}&destination=${encodeURIComponent(esName + ", Lima, Peru")}&travelmode=driving`} target="_blank" rel="noopener noreferrer">{en ? "Get directions ↗" : "Cómo llegar ↗"}</a>
          </article>
        ))}
      </div>
      <p style={{ marginTop: 20, fontSize: "0.9rem" }}>{en ? "Reference prices, distances and driving times are approximate and subject to change. Confirm admission prices and opening hours before visiting." : "Los precios referenciales, las distancias y los tiempos en auto son aproximados y pueden variar. Confirme los precios de ingreso y horarios antes de su visita."}</p>
    </section>
  </main>;
}
