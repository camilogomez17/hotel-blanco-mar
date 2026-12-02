import { checkIn, checkOut, copy } from "../data/hotel";
import type { Language } from "../data/site-routes";

export function ServicesGrid({ language }: { language: Language }) {
  return (
    <ul className="amenity-grid">
      {copy[language].amenities.map(item => <li className="amenity" key={item}>{item}</li>)}
    </ul>
  );
}

export function StayTimes({ language }: { language: Language }) {
  const text = copy[language];
  return (
    <dl className="check-times">
      <div><dt>{text.arrival}</dt><dd>{checkIn}</dd></div>
      <div><dt>{text.departure}</dt><dd>{checkOut}</dd></div>
    </dl>
  );
}

export function PolicyDetails({ language }: { language: Language }) {
  return <ul className="hotel-policies">{copy[language].policies.map(policy => <li key={policy}>{policy}</li>)}</ul>;
}
