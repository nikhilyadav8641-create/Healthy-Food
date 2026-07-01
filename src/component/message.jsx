let Message = () => {
  let fooditems = ["Dal", "Green Vegetable", "Roti", "Salad", "Milk"];
  return <>{fooditems.length === 0 && <h3>I am still Hungry</h3>}</>;
};
export default Message;
