import Item from "./item";
function Fooditem() {
  let fooditems = ["Sabzi", "Green Vegetable", "Roti", "Salad", "Milk","Aloo","Bindi"];
  return (
    <ul className="list-group">
      {fooditems.map((item) => (
        <Item key={item} fooditem={item}> </Item>
      ))}
    </ul> 
  );
}
export default Fooditem;
