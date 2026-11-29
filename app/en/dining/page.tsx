import type { Metadata } from "next";
import CafeOverview from "../../components/CafeOverview";
import { whatsapp } from "../../data/hotel";

export const metadata: Metadata = {
  title: "Café | Hotel BlueThree Chancay",
  description: "Explore the BlueThree Café menu: breakfasts, natural juices, drinks and more.",
};

const breakfast = [
  { name: "Egg sandwich", description: "2 eggs", portion: "2 bread rolls" },
  { name: "Chicken sandwich", description: "Chicken, shoestring potatoes, mayonnaise, lettuce", portion: "2 bread rolls" },
  { name: "Huachana sausage", description: "Huachana sausage with egg", portion: "2 bread rolls" },
];
type MenuItem = { name: string; description?: string; portion?: string };
function MenuSection({ title, items }: { title: string; items: MenuItem[] }) {
  return <section className="cafe-menu-section">
    <div className="cafe-menu-section-head"><h3>{title}</h3></div>
    <div className="cafe-menu-items">{items.map(item => <div className="cafe-menu-item" key={item.name}>
      <div className="cafe-menu-item-main"><div className="cafe-menu-item-title"><h4>{item.name}</h4>{item.portion && <span>{item.portion}</span>}</div>{item.description && <p>{item.description}</p>}</div>
    </div>)}</div>
  </section>;
}

export default function Gastronomia() {
  return <main className="template-page cafe-page">
    <CafeOverview language="en" />
    <section className="section-wrap cafe-menu" aria-label="BlueThree Café menu">
      <div className="cafe-menu-included">
        <div className="cafe-menu-intro"><h2>Included Breakfast</h2></div>
        <div className="cafe-menu-included-grid">
          <MenuSection title="Breakfast sandwiches" items={breakfast}/>
          <MenuSection title="Coffee and oatmeal" items={[{name:"Coffee",portion:"1 cup"},{name:"Oatmeal",portion:"1 cup"}]}/>
        </div>
      </div>
      <div className="cafe-menu-footer"><a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">Contact the hotel ↗</a></div>
    </section>
  </main>;
}
