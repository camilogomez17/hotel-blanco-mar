import Image from "next/image";
import { whatsapp } from "../data/hotel";

const eventPhotos = {
  meeting: "/organized_photos/events/CorporateEvents.jpeg",
  celebration: "/organized_photos/events/LoveorAnniversaryOrBirthdayDecorationServices.jpeg",
};

const copy = {
  es: {
    title: "Reuniones y eventos",
    intro: "Organiza una reunión de trabajo o celebra una ocasión especial en Hotel BlueThree Chancay. Cuéntanos qué tienes en mente para consultar espacios, servicios y cotizaciones.",
    photo: "Espacio para eventos corporativos en Hotel BlueThree Chancay",
    celebrationPhoto: "Habitación decorada para una celebración en Hotel BlueThree Chancay",
    options: "Planifica tu evento",
    cards: [
      { title: "Organiza un evento", description: "Consulta opciones para reuniones empresariales y eventos corporativos.", action: "Solicitar cotización" },
      { title: "Encuentra un espacio", description: "Cuéntanos la fecha, el número de invitados y el montaje que necesitas.", action: "Consultar espacios" },
      { title: "Hospeda a tu grupo", description: "Consulta disponibilidad de habitaciones para los asistentes a tu evento.", action: "Consultar alojamiento" },
    ],
    celebration: { title: "Celebraciones y decoraciones", description: "Consulta las opciones de decoración para cumpleaños, aniversarios y otras ocasiones especiales.", action: "Consultar decoraciones" },
    capacity: { title: "Capacidad y montaje", description: "Indícanos la fecha, el número de invitados y el tipo de evento. El hotel te confirmará qué espacios y montajes están disponibles y cuántas personas pueden recibir.", action: "Consultar capacidad" },
  },
  en: {
    title: "Meetings and events",
    intro: "Plan a business meeting or celebrate a special occasion at Hotel BlueThree Chancay. Tell us what you have in mind and ask about venues, services, and pricing.",
    photo: "Corporate event space at Hotel BlueThree Chancay",
    celebrationPhoto: "Guest room decorated for a celebration at Hotel BlueThree Chancay",
    options: "Plan your event",
    cards: [
      { title: "Host an event", description: "Ask about options for business meetings and corporate events.", action: "Request a quote" },
      { title: "Find a meeting space", description: "Tell us your date, guest count, and preferred room setup.", action: "Ask about venues" },
      { title: "Stay as a group", description: "Ask about room availability for guests attending your event.", action: "Ask about guest rooms" },
    ],
    celebration: { title: "Celebrations and decorations", description: "Ask about decorations for birthdays, anniversaries, and other special occasions.", action: "Ask about decorations" },
    capacity: { title: "Capacity and room setup", description: "Share your date, guest count, and event type. The hotel will confirm which venues and setups are available and how many guests they can accommodate.", action: "Ask about capacity" },
  },
};

const planningIcons = [
  "M4 6h16v15H4zM8 3v6m8-6v6M4 11h16m-13 4h4m3 0h3",
  "M3 9h18v8H3zM6 17v4m12-4v4M7 5v4m5-4v4m5-4v4",
  "M3 18V6m0 10h18v4m0-4v-4a2 2 0 0 0-2-2h-9v6M6 12h1",
];

function ContactLink({ label }: { label: string }) {
  return <a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">{label}</a>;
}

export default function EventsOverview({ language }: { language: keyof typeof copy }) {
  const text = copy[language];

  return (
    <main className="template-page events-page">
      <div className="events-hero">
        <Image src={eventPhotos.meeting} alt={text.photo} fill sizes="100vw" loading="eager" />
      </div>
      <section className="section-wrap events-intro" aria-labelledby="events-title">
        <h1 id="events-title">{text.title}</h1>
        <p>{text.intro}</p>
      </section>
      <section className="events-planning" aria-labelledby="events-options">
        <div className="section-wrap">
          <h2 id="events-options">{text.options}</h2>
          <div className="events-planning-grid">
            {text.cards.map((card, index) => (
              <article className="events-planning-card" key={card.title}>
                <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={planningIcons[index]} />
                </svg>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ContactLink label={card.action} />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-wrap events-celebration" aria-labelledby="events-celebration-title">
        <div className="events-celebration-photo">
          <Image src={eventPhotos.celebration} alt={text.celebrationPhoto} fill
            sizes="(max-width: 767px) 100vw, 45vw" />
        </div>
        <div className="events-celebration-copy">
          <h2 id="events-celebration-title">{text.celebration.title}</h2>
          <p>{text.celebration.description}</p>
          <ContactLink label={text.celebration.action} />
        </div>
      </section>
      <section className="events-capacity" aria-labelledby="events-capacity-title">
        <div className="section-wrap">
          <h2 id="events-capacity-title">{text.capacity.title}</h2>
          <p>{text.capacity.description}</p>
          <ContactLink label={text.capacity.action} />
        </div>
      </section>
    </main>
  );
}
