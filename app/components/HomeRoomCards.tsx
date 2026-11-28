"use client";

import { useEffect, useState } from "react";
import { rooms, whatsapp } from "../data/hotel";
import Image from 'next/image'

export default function HomeRoomCards() {
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    if (selected === null) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);

  const orderedRooms = [...rooms].reverse();
  const balcony = orderedRooms.findIndex(room => room.src.endsWith('/JacuzziBalconyGardenViewSuite.jpeg'));
  const tantric = orderedRooms.findIndex(room => room.src.endsWith('/JacuzziRoomGardenView.jpeg'));
  if (balcony >= 0 && tantric >= 0) {
    [orderedRooms[balcony], orderedRooms[tantric]] = [orderedRooms[tantric], orderedRooms[balcony]];
  }

  return (
    <section className="home-room-showcase section-wrap" id="habitaciones" aria-labelledby="home-room-heading">
      <h2 id="home-room-heading">Habitaciones y suites</h2>
      <div className="home-room-cards" aria-label="Habitaciones y suites">
        {orderedRooms.map((room) => (
          <article className="home-room-card" key={room.name + room.src}>
            <div className="home-room-image"><Image width={1200} height={800} src={room.src} alt={room.name} loading="lazy" /></div>
            <div className="home-room-card-body">
              <h3>{room.name}</h3>
              <p className="text-sm text-[#52616f]">{room.quantity} {room.quantity === 1 ? "unidad" : "unidades"}</p>
              <button type="button" className="home-room-details" onClick={() => setSelected(rooms.indexOf(room))}>Ver detalles de la habitación</button>
              <ul className="mb-4 grid grid-cols-2 gap-x-4 gap-y-1 pl-4 text-sm text-[#52616f]">
                {[room.features.filter(feature => /cama/i.test(feature)).join(" + "), ...room.features.filter(feature => /personas|adultos|Aire acondicionado|Minibar/i.test(feature) && !(room.src.includes("DoubleBedRoomJacuzzi") && feature === "Minibar"))].filter(Boolean).map(feature => <li className="list-disc wrap-break-word" key={feature}>{feature}</li>)}
              </ul>
              <a className="home-room-book" href={whatsapp} target="_blank" rel="noopener noreferrer">Consultar tarifas</a>
            </div>
          </article>
        ))}
      </div>
      <div className="home-room-all"><a href="/habitaciones">Explorar todas las habitaciones</a></div>
      {selected !== null && (
        <div className="home-room-modal-backdrop" onClick={() => setSelected(null)}>
          <div className="home-room-modal" role="dialog" aria-modal="true" aria-label={rooms[selected].name} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="home-room-modal-close" onClick={() => setSelected(null)} aria-label="Cerrar">×</button>
            <Image width={1200} height={800} src={rooms[selected].src} alt={rooms[selected].name} />
            <h3>{rooms[selected].name}</h3>
            <p>{rooms[selected].description}</p>
            <h4>Características de la habitación</h4>
            <ul className="home-room-modal-features">{rooms[selected].features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a className="home-room-book" href={whatsapp} target="_blank" rel="noopener noreferrer">Consultar disponibilidad y tarifas</a>
          </div>
        </div>
      )}
    </section>
  );
}
