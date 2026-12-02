import type { Metadata } from "next";
import CafeOverview from "../../components/CafeOverview";
import { whatsapp } from "../../data/hotel";

export const metadata: Metadata = {
  title: "Café | Hotel Blanco Mar",
  description: "Ask the hotel about dining near El Rodadero.",
};

const breakfast: { name: string; description?: string; portion?: string; price?: string }[] = [];
const juices: { name: string; description?: string; portion?: string; price?: string }[] = [];
const meals: { name: string; description?: string; portion?: string; price?: string }[] = [];
const drinks: { name: string; description?: string; portion?: string; price?: string }[] = [];
const alcoholicDrinks: { name: string; description?: string; portion?: string; price?: string }[] = [];

type MenuItem = { name: string; description?: string; portion?: string; price?: string };
function MenuSection({ title, note, items }: { title: string; note?: string; items: MenuItem[] }) {
  return <section className="cafe-menu-section">
    <div className="cafe-menu-section-head"><h4>{title}</h4>{note && <p>{note}</p>}</div>
    <div className="cafe-menu-items">{items.map(item => <div className="cafe-menu-item" key={item.name}>
      <div className="cafe-menu-item-main"><div className="cafe-menu-item-title"><h5>{item.name}</h5>{item.portion && <span>{item.portion}</span>}</div>{item.description && <p>{item.description}</p>}</div>
      {item.price && <strong className="cafe-menu-price">COP {item.price}</strong>}
    </div>)}</div>
  </section>;
}

export default function Gastronomia() {
  return <main className="template-page cafe-page">
    <CafeOverview language="en" />
    <section className="section-wrap cafe-menu" aria-label="Dining information">
      <div className="cafe-menu-intro"><p className="eyebrow">EL RODADERO</p><h2>Dining information</h2><p>Ask reception for local dining options.</p></div>
      <div className="cafe-menu-grid">
        <div className="cafe-menu-column">
          <section className="cafe-menu-included-items" aria-labelledby="cafe-included-breakfast">
            <h3 className="cafe-menu-group-title" id="cafe-included-breakfast">Breakfast information</h3>
            <MenuSection title="Breakfast sandwiches" items={breakfast}/>
            <MenuSection title="Coffee and oatmeal" items={[]}/>
          </section>
          <h3 className="cafe-menu-group-title">À la carte dishes</h3>
          <MenuSection title="Omelettes" items={meals}/>
          <MenuSection title="Fresh juices" items={juices}/>
        </div>
        <div className="cafe-menu-column">
          <h3 className="cafe-menu-group-title">Beverages</h3>
          <MenuSection title="Soft drinks & water" items={drinks}/>
          <MenuSection title="Alcoholic beverages" items={alcoholicDrinks}/>
        </div>
      </div>
      <div className="cafe-menu-footer"><p>Contact reception for current information.</p><a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">Contact the hotel ↗</a></div>
    </section>
  </main>;
}
