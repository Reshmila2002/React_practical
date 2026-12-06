import { useState } from 'react';
interface ListGroupProps { heading: string; items: string[]; onItemClick?: (item: string) => void }
export default function ListGroup({ heading, items, onItemClick }: ListGroupProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  return <><h3>{heading}</h3>{items.length === 0 ? <p>No cities available.</p> :
    <ul className="list-group">{items.map((item, index) => <li key={item}
      className={`list-group-item ${selectedIndex === index ? 'active' : ''}`}>
      <button className="city-button" onClick={event => {
        console.log(`City index: ${index}`, event); setSelectedIndex(index); onItemClick?.(item);
      }}>{item}</button>
    </li>)}</ul>}</>;
}
