import Item from "./item";
import AddItem from "./AddItem";
import { useState } from "react";
function Fooditem({ items }) {
  // let fooditems = ["Sabzi", "Green Vegetable", "Roti", "Salad", "Milk","Aloo","Bindi"];

  let [activeItem, setActiveItems] = useState([]);

  let onBuyButton = (item, event) => {
    let newItems = [...activeItem, item];
    setActiveItems(newItems);
  };
  return (
    <ul className="list-group ">
      {items.map((item) => (
        <Item
          key={item}
          fooditem={item}
          bought={activeItem.includes(item)}
          handleBuyButton={(event) => onBuyButton(item, event)}
        >
          {" "}
        </Item>
      ))}
    </ul>
  );
}
export default Fooditem;
