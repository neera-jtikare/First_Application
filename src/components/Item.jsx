import styles from "./Item.module.css";
const Item = ({foodList}) => {
  return (
    <li className={`${styles["kg-item"]} list-group-item`}>
      <span className={styles["kg-span"]}> {foodList}</span>
    </li>
  );
};

export default Item;
