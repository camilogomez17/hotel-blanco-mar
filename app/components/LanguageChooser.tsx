"use client";

import { usePathname } from "next/navigation";
import { findSiteRoute, siteRoutes, type Language } from "../data/site-routes";

const labels = { es: "Español", en: "English" } as const;

export function LanguageChooser({ language }: { language: Language }) {
  const route = findSiteRoute(usePathname()) ?? siteRoutes.home;
  return (
    <label className="language-chooser" data-language-chooser>
      <span className="sr-only">Idioma / Language</span>
      <span aria-hidden="true" className="language-chooser-icon">◎</span>
      <select aria-label="Idioma / Language" value={language} onChange={event => {
        const target = event.target.value as Language;
        window.location.assign(route[target] + window.location.search + window.location.hash);
      }}>
        <option value="es" lang="es">Español</option>
        <option value="en" lang="en">English</option>
      </select>
    </label>
  );
}

export function AlternateLanguageLink({ language }: { language: Language }) {
  const route = findSiteRoute(usePathname());
  const alternate = language === "en" ? "es" : "en";
  if (!route) return null;
  return <a href={route[alternate]} hrefLang={alternate === "es" ? "es-CO" : "en"} lang={alternate}>{labels[alternate]}</a>;
}
