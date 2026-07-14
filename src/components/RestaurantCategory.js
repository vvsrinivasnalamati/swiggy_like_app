import React from "react";
import ItemList from "./ItemList";
import { useState } from "react";

const RestaurantCategory = ({ category, showItems, setShowIndex, index }) => {
  /* const [showItems, setShowItems] = useState(false); */
  const handleOnClick = () => {
    setShowIndex(index);
  };
  return (
    <div className="restaurant-category">
      <div className="category-accordion-header" onClick={handleOnClick}>
        <span>{category.category}</span>
        <span>{showItems ? "▼" : "▲"}</span>
      </div>
      <div className="category-accordion-content">
        {showItems && <ItemList items={category.items} />}
      </div>
    </div>
  );
};

export default RestaurantCategory;
