import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Heading from "./component/Heading";
import Fooditem from "./component/list-items";
import Message from "./component/message";
import Container from "./component/Container";
import FoodInput from "./component/FoodInput";
import AddItem from "./component/AddItem";
import { useState } from "react";
function App() {
  //   let fooditems=['Dal','Green Vegetable','Roti','Salad','Milk']
  // let fooditems=[]
//   let [textToShow, setTextState] = useState();
  let [foodItems, setFoodItems] = useState(['Dal','Green Vegetable','Roti']);
  const handleKeyDown = (event) => {
    if(event.key==='Enter'){
        let newFoodItem=event.target.value;
        event.target.value=""
        let newItems=[...foodItems,newFoodItem]
        setFoodItems(newItems)
    console.log(newFoodItem)
    }
    // console.log(event.target.value);
    // setTextState(event.target.value)
  };
  return (
    <> 
      <Container>
        <Heading></Heading>
        <Message items={foodItems}> </Message>
        <FoodInput handleKeyDown={handleKeyDown}></FoodInput>
        {/* <AddItem></AddItem> */}
        <Fooditem items={foodItems}></Fooditem>
      </Container>
      <Container>
        <p>Hey these are healthy food you sholud eat</p>
      </Container>
    </>
  );
}

export default App;
