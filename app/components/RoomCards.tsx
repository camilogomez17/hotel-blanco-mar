import Link from "next/link";
import { copy, roomArea, rooms } from "../data/hotel";
import { siteRoutes, type Language } from "../data/site-routes";

export function RoomCards({ language, choices, preview = false }: {
  language: Language;
  choices: readonly (typeof rooms)[number][];
  preview?: boolean;
}) {
  const text = copy[language];
  return (
    <ul className="room-grid">
      {choices.map(room => (
        <li className="room-card" key={room.guests}>
          <div>
            <h3>{room[language]}</h3>
            <p>{text.capacity} · {room.guests} {text.guests}</p>
            {preview ? (
              <Link className="text-link" href={siteRoutes.rooms[language]}>
                {language === "en" ? "View room details" : "Ver detalles"}
              </Link>
            ) : (
              <>
                <dl className="room-details">
                  <div><dt>{text.beds}</dt><dd>{room.beds[language]}</dd></div>
                  <div><dt>{text.area}</dt><dd>{roomArea}</dd></div>
                </dl>
                {"extra" in room && <p className="room-extra">{room.extra[language]}</p>}
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
