import React from "react";

const ItemList = ({ items }) => {
  console.log("Item List Info:", items);
  return (
    <ul className="item-list">
      {items?.map((item) => (
        <li key={item.id} className="menu-item">
          <span>{item.name}</span> - <span>₹{item.price}</span>
        </li>
      ))}
    </ul>
  );
};

export default ItemList;
