import Image from "next/image";
import Link from "next/link";

export default function HomeDiningFeature({ language }: { language: "es" | "en" }) {
  const es = language === "es";

  return (
    <section className="section-wrap home-dining-feature" aria-labelledby="home-dining-heading">
      <Image
        className="home-dining-feature-photo"
        src="/blanco-mar/placeholder.svg?slot=eggs-toast-and-orange-juice-booking-775110956-jpg"
        alt={es ? "" : ""}
        width={577}
        height={430}
        sizes="(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 570px"
      />
      <div className="home-dining-feature-copy">
        <h2 id="home-dining-heading">{es ? "Cafetería y bebidas" : "Café and drinks"}</h2>
        <p>{es
          ? "Consulta con recepción sobre opciones de comida en El Rodadero."
          : "Ask reception about dining options in El Rodadero."}</p>
        <Link className="button button-dark" href={es ? "/gastronomia" : "/en/dining"}>
          {es ? "Ver información" : "Explore dining"}
        </Link>
      </div>
    </section>
  );
}
