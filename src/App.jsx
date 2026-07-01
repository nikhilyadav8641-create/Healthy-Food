import React from "react";
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import Heading from "./component/Heading";
import Fooditem from "./component/list-items";
import Message from "./component/message";
function App() {
  // let fooditems=['Dal','Green Vegetable','Roti','Salad','Milk']
  // let fooditems=[] 
  return(
    <>
    <Heading></Heading>
    <Message> </Message>
    <Fooditem></Fooditem>
  </> )
}

export default App  
