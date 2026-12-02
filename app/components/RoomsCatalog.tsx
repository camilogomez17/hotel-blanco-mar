"use client";

import { useState } from "react";
import { RoomCards } from "./RoomCards";
import { copy, rooms } from "../data/hotel";
import { siteRoutes, type Language } from "../data/site-routes";

export default function RoomsCatalog({ language }: { language: Language }) {
  const [activeTab, setActiveTab] = useState(0);
  const title = siteRoutes.rooms.labels[language];
  const en = language === "en";
  const tabs = [en ? "All rooms" : "Todas", ...rooms.map(room => room[language])];
  const visibleRooms = rooms.filter((_, index) => activeTab === 0 || index + 1 === activeTab);

  return (
    <main className="rooms-catalog">
      <header className="section-wrap page-heading text-center">
        <h1>{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl">{copy[language].roomFeatures}</p>
      </header>
      <section className="mt-8" aria-label={en ? "Room categories" : "Categorías de habitaciones"}>
        <div className="border-y border-(--line)">
          <div className="section-wrap">
            <div role="tablist" aria-label={title} className="flex overflow-x-auto" onKeyDown={event => {
              const next = {
                ArrowRight: (activeTab + 1) % tabs.length,
                ArrowLeft: (activeTab + tabs.length - 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setActiveTab(next);
              document.getElementById(`room-tab-${next}`)?.focus();
            }}>
              {tabs.map((label, index) => (
                <button key={label} type="button" id={`room-tab-${index}`} role="tab"
                  aria-selected={index === activeTab} aria-controls="room-category-panel"
                  tabIndex={index === activeTab ? 0 : -1} onClick={() => setActiveTab(index)}
                  className={`grow cursor-pointer border-b-4 px-4 py-3 text-sm font-bold whitespace-nowrap sm:text-base ${index === activeTab ? "border-(--blue) text-(--blue)" : "border-transparent"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div id="room-category-panel" role="tabpanel" tabIndex={0} aria-labelledby={`room-tab-${activeTab}`} className="section-wrap content-section">
          <RoomCards language={language} choices={visibleRooms} />
        </div>
      </section>
    </main>
  );
}
