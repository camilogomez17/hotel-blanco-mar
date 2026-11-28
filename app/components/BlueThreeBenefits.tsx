import Link from "next/link";

const icons = [
  <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/></>,
  <><path d="m5 11 2-5h10l2 5M5 11h14a2 2 0 0 1 2 2v5H3v-5a2 2 0 0 1 2-2ZM5 18v2m14-2v2"/><path d="M7 14h2m6 0h2"/></>,
  <><path d="M3 10 12 3l9 7v10H3z"/><path d="M9 20v-7h6v7"/></>,
  <><path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></>,
  <><path d="M4 8h16v12H4zM8 8V5h8v3M4 13h16"/><path d="M10 16h4"/></>,
  <><rect x="3" y="2" width="10" height="20" rx="2"/><path d="M7 18h2"/><circle cx="17" cy="8" r="3"/><path d="M17 11v9m0-3h3m-3-3h2"/></>
];

export default function BlueThreeBenefits({language}:{language:"es"|"en"}) {
  const english=language==="en";
  const items=english?[
    ["Explore our rooms","/en/rooms"],
    ["Private transport","/en/hotel-information#private-transport"],
    ["Discover amenities","/en/hotel-information"],
    ["Explore our location","/en/location"],
    ["Ask about special stays","/en/contact"],
    ["Digital Key","/en/hotel-information#digital-key"]
  ]:[
    ["Explora nuestras habitaciones","/habitaciones"],
    ["Transporte privado","/informacion-del-hotel#private-transport"],
    ["Conoce los servicios","/informacion-del-hotel"],
    ["Descubre la ubicación","/ubicacion"],
    ["Consulta estadías especiales","/contacto"],
    ["Llave digital","/informacion-del-hotel#digital-key"]
  ];
  return <section className="bluethree-benefits" aria-labelledby="bluethree-benefits-title">
    <div className="bluethree-benefits-inner">
      <h2 id="bluethree-benefits-title">BlueThree</h2>
      <ul className="bluethree-benefits-list">
        {items.map(([label,href],index)=><li key={href+label}>
          <Link href={href}>
            <svg className="bluethree-benefit-icon" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[index]}</svg>
            <span>{label}</span>
          </Link>
        </li>)}
      </ul>
    </div>
  </section>;
}
