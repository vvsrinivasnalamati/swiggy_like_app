import React from "react";

const RestaurantCard = (props) => {
  const { name, cuisines, avgRating } = props.data;
  return (
    <div className="restaurant-card">
      <img
        className="restaurant-image"
        src="https://picsum.photos/200/300?restaurant"
        alt="restaurant"
      />
      <h4>{name}</h4>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating}</h4>
    </div>
  );
};

export default RestaurantCard;
