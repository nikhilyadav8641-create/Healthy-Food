import styles from "./FoodInput.module.css";
import AddItem from "./AddItem";

const FoodInput = ({handleKeyDown}) => {  
  return (
    // <input
    //   type="text"
    //   placeholder="Enter Food item here"
    //   className={styles.foodInput}
    //   onKeyDown ={handleKeyDown}
    // />
     <li className= "list-group-item" >
      <input
      type="text"
      placeholder="Enter Food item here"
      className={`${styles.foodInput} button`}
      onKeyDown ={handleKeyDown}
    />
      <AddItem></AddItem>
    </li>
  );
};
export default FoodInput;
//  <li className={`${style["Kg-item"]} list-group-item `} >
//       <input
//       type="text"
//       placeholder="Enter Food item here"
//       className={styles.foodInput}
//       onKeyDown ={handleKeyDown}
//     />
//       <AddItem></AddItem>
//     </li>