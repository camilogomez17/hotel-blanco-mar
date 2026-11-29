import type { Metadata } from "next";
import CafeOverview from "../components/CafeOverview";
import { whatsapp } from "../data/hotel";

export const metadata: Metadata = {
  title: "Cafetería | Hotel BlueThree Chancay",
  description: "Consulta el menú de Cafetería BlueThree: desayunos, jugos naturales, bebidas y más.",
};

const breakfast = [
  { name: "Pan con huevo", description: "2 huevos", portion: "2 panes" },
  { name: "Pan con pollo", description: "Pollo, papas al hilo, mayonesa, lechuga", portion: "2 panes" },
  { name: "Salchicha huachana", description: "Salchicha huachana con huevo", portion: "2 panes" },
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
    <CafeOverview language="es" />
    <section className="section-wrap cafe-menu" aria-label="Menú de Cafetería BlueThree">
      <div className="cafe-menu-included">
        <div className="cafe-menu-intro"><h2>Desayunos Incluidos</h2></div>
        <div className="cafe-menu-included-grid">
          <MenuSection title="Sándwiches de desayuno" items={breakfast}/>
          <MenuSection title="Café y avena" items={[{name:"Café",portion:"1 taza"},{name:"Avena",portion:"1 taza"}]}/>
        </div>
      </div>
      <div className="cafe-menu-footer"><a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">Consultar al hotel ↗</a></div>
    </section>
  </main>;
}
