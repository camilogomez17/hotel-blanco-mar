import Image from "next/image";

const copy = {
  es: {
    photoAlt: "Desayuno con huevos, tostadas y jugo de naranja",
    title: "Cafetería y bebidas",
    intro: "Descubre el menú de Cafetería BlueThree. Desayunos, jugos y bebidas para acompañar tu estadía.",
    breakfast: "Desayuno",
    included: "Incluido en la tarifa de habitación",
    details: "Consulta las opciones de desayuno en nuestra carta.",
    dining: "Servicios de cafetería",
    amenities: ["Cafetería", "Servicio a la habitación", "Dietas especiales (vegetarianas, veganas, etc.)"],
  },
  en: {
    photoAlt: "Breakfast with eggs, toast, and orange juice",
    title: "Café and drinks",
    intro: "Discover the BlueThree Café menu: breakfasts, juices and drinks to enjoy during your stay.",
    breakfast: "Breakfast",
    included: "Included in room rates",
    details: "See breakfast options in our menu.",
    dining: "Dining amenities",
    amenities: ["Café", "Room service", "Special diets (vegetarian, vegan, etc.)"],
  },
};

const icons = {
  breakfast: "M3 22h18M5 11h11v3a5.5 5.5 0 0 1-11 0v-3ZM16 12h2a2 2 0 0 1 0 4h-2M8 3v4m4-4v4",
  cafe: "M4 3v5a3 3 0 0 0 6 0V3M7 3v19M20 3c-4 2-5 5-5 10h5m0-10v19",
  roomService: "M2 19h20M4 16a8 8 0 0 1 16 0H4Zm8-8V5m-1 0h2",
  specialDiets: "M5 20c4-6 8-9 13-13M6 17C2 8 12 5 21 3c-1 10-4 18-13 16",
};

function DiningIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

const amenityIcons = ["cafe", "roomService", "specialDiets"] as const;

export default function CafeOverview({ language }: { language: keyof typeof copy }) {
  const text = copy[language];

  return (
    <>
      <div className="cafe-hero">
        <Image
          src="/organized_photos/dining/eggs-toast-and-orange-juice-booking-775110956.jpg"
          alt={text.photoAlt}
          fill
          sizes="100vw"
          loading="eager"
        />
      </div>
      <section className="cafe-overview-heading section-wrap">
        <h1>{text.title}</h1>
        <p>{text.intro}</p>
      </section>
      <section className="cafe-overview-band" aria-labelledby="cafe-breakfast-heading cafe-dining-heading">
        <div className="section-wrap cafe-overview-grid">
          <div>
            <h2 id="cafe-breakfast-heading">{text.breakfast}</h2>
            <div className="cafe-breakfast-summary">
              <DiningIcon name="breakfast" />
              <p><strong>{text.included}</strong></p>
              <p>{text.details}</p>
            </div>
          </div>
          <div>
            <h2 id="cafe-dining-heading">{text.dining}</h2>
            <ul>
              {amenityIcons.map((name, index) => (
                <li key={name}><DiningIcon name={name} /><span>{text.amenities[index]}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
