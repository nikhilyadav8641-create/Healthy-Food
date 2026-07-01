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

const Item = ({fooditem}) => {
  // let {fooditem}=props
  return (
    <li className={style["Kg-item"]} >
      <span className={style["kg-span"]}>{fooditem}</span>
    </li>
  );
};
export default Item;

