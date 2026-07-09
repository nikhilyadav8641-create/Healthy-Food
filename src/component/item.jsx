import style from "./item.module.css"
/* method 1*/
// const Item = (props) => {
//   return (
//     <li key={props.fooditem} className="list-group-item">
//       {props.fooditem}
//     </li>
//   );
// };
// export default Item;


        /* method 2 Destructing*/

// const Item = (props) => {
//   let {fooditem}=props
//   return (
//     <li className="list-group-item">
//       {fooditem}
//     </li>
//   );
// };
// export default Item;

        /* method 3*/

const Item = ({fooditem,bought ,handleBuyButton}) => {
  // let {fooditem}=props
  // const handleBuyButtonClicked = (event)=>{
  //   // console.log(event)
  //   console.log(`${fooditem} being bought`)
  // }
  return (
    <li className={`${style["Kg-item"]} list-group-item  ${bought && "active"}`} >
      <span className={style["kg-span"]}>{fooditem}</span>
      <button className={`${style.button} btn btn-info`} onClick={handleBuyButton}>Buy</button>
    </li>
  );
};
export default Item;

