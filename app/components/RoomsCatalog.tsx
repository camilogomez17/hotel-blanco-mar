"use client";

import { useState } from "react";
import { rooms, whatsapp } from "../data/hotel";
import { roomTranslations } from "../data/roomTranslations";

const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814";
import Image from 'next/image'

export default function RoomsCatalog({ language = "es" }: { language?: "es" | "en" }) {
  const en = language === "en";
  const [category, setCategory] = useState("all");
  const tabs = [
    { id: "all", es: "Todas", en: "All" },
    ...rooms.map((room, index) => ({ id: String(index), es: room.name, en: ["Single room", "Double room", "Triple room", "Quadruple room"][index] })),
  ];
  const visibleRooms = category === "all" ? rooms : rooms.filter((_, index) => String(index) === category);
  const tr = (s: string) => en ? (roomTranslations[s] ?? s) : s;
  const commonFeatures = ["Wi-Fi", "No fumar", "Estacionamiento incluido", "Aire acondicionado", "Calefacción", "Minibar"]
    .filter(feature => rooms.length > 0 && rooms.every(room => room.features.includes(feature)))
    .map(feature => feature === "No fumar" ? (en ? "Non-smoking rooms" : "Habitaciones para no fumadores") : tr(feature));
  const stayFeatures = [
    ...commonFeatures,
    en ? "Private bathroom" : "Baño privado",
    en ? "Flat-screen TV" : "Televisor de pantalla plana",
    en ? "Non-smoking rooms" : "Habitaciones para no fumadores",
  ];

  return <main className="blue-rooms-page">
    <header className="section-wrap">
      <h1 className="py-6 text-center text-[32px] leading-tight font-bold text-[#002b55] sm:py-7 sm:text-[40px]">{en ? "Rooms" : "Habitaciones"}</h1>
      <div className="mb-4 sm:mb-5">
        <h2 className="pb-2 text-center text-lg font-bold text-[#002b55]">{en ? "Amenities and stay options" : "Comodidades y opciones para tu estadía"}</h2>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-base">
          {stayFeatures.map(feature => (
            <li key={feature} className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </header>
    <section aria-label={en ? "Room categories" : "Categorías de habitaciones"}>
      <div className="border-y border-[#d7e0e8]">
        <div className="section-wrap">
          <div role="tablist" aria-label={en ? "Room types" : "Tipos de habitación"} className="flex overflow-x-auto pt-2" onKeyDown={event => {
            const index = tabs.findIndex(tab => tab.id === category);
            const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
            if (next < 0) return;
            event.preventDefault();
            setCategory(tabs[next].id);
            document.getElementById("room-tab-" + tabs[next].id)?.focus();
          }}>
            {tabs.map(tab => <button key={tab.id} id={"room-tab-" + tab.id} type="button" role="tab" aria-selected={category === tab.id} aria-controls="room-category-panel" tabIndex={category === tab.id ? 0 : -1} onClick={() => setCategory(tab.id)} className={"grow cursor-pointer whitespace-nowrap border-b-4 px-4 py-3 text-lg font-bold sm:text-xl " + (category === tab.id ? "border-[#003b71] text-[#003b71]" : "border-transparent text-[#202b36] hover:text-[#003b71]")}>{en ? tab.en : tab.es}</button>)}
          </div>
        </div>
      </div>
      <div id="room-category-panel" role="tabpanel" aria-labelledby={"room-tab-" + category} tabIndex={0} className="section-wrap py-5">
        <p className="mb-4 text-sm" aria-live="polite">{en ? "Room options: " : "Opciones de alojamiento: "}{visibleRooms.length}</p>
        {visibleRooms.length === 0 && <p className="py-8 text-center">{en ? "No rooms in this category." : "No hay habitaciones en esta categoría."}</p>}
        <ul className="blue-rooms-list grid! grid-cols-1! gap-4! p-0! md:grid-cols-2! lg:grid-cols-3! xl:grid-cols-4!">
          {visibleRooms.map((room, index) => {
            const highlights = [room.features.filter(f => /cama/i.test(f)).map(tr).join(" + "), ...room.features.filter(f => /personas|adultos|Aire acondicionado|Minibar/i.test(f) && !(room.src.includes("DoubleBedRoomJacuzzi") && f === "Minibar")).map(tr)].filter(Boolean);
            return <li key={room.name + room.src} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#d7e0e8] bg-white">
              <Image width={1200} height={800} className="aspect-7/4 w-full object-cover" src={room.src} alt={tr(room.name)} loading={index < 2 ? "eager" : "lazy"} />
              <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
                <h3 className="text-lg leading-snug font-bold">{tr(room.name)}</h3>
                <p className="text-sm text-[#52616f]">{room.features[0]}</p>
                <details className="mb-3">
                  <summary className="cursor-pointer py-1 text-sm font-semibold text-[#003b71] underline">{en ? "View room details" : "Ver detalles de la habitación"}</summary>
                  <p className="my-2 text-sm">{en ? tr(room.name) : room.description}</p>
                  <ul className="list-disc pl-5 text-sm">{room.features.map(feature => <li key={feature}>{tr(feature)}</li>)}</ul>
                </details>
                <ul className="mb-4 grid grid-cols-2 gap-x-4 gap-y-1 pl-4 text-sm text-[#52616f]">{highlights.map(feature => <li className="list-disc wrap-break-word" key={feature}>{feature}</li>)}</ul>
                <a className="mt-auto block rounded bg-[#003b71] px-3 py-3 text-center text-sm font-bold text-white! hover:bg-[#002b55]" href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? "Check availability" : "Consultar disponibilidad"}</a>
              </div>
            </li>;
          })}
        </ul>
      </div>
    </section>
    <footer className="section-wrap blue-rooms-footer"><a href={mapsUrl} target="_blank" rel="noopener noreferrer">{en ? "View Hotel Blanco Mar On Google Maps ↗" : "Ver Hotel Blanco Mar En Google Maps ↗"}</a></footer>
  </main>;
}
