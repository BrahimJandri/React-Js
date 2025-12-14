import { useState } from "react";

// n3rfou props li ghadi nst3mlo f had l component
interface ListGroupProps {
    items: string[];
    heading: string;
}

export default function ListGroup({items, heading}: ListGroupProps) { // destructuring props
  const [selectedIndex, setSelectedIndex] = useState(-1); // useState bach n3rfo l item li mselecti katred array index w function 
  return (
    <>
      <h1>{heading}</h1> // heading li ghadi n3rfo f props
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => setSelectedIndex(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
