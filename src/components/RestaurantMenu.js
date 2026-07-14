import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
  const [resInfo, setResInfo] = useState([]);
  const [showIndex, setShowIndex] = useState();
  const { id } = useParams();

  useEffect(() => {
    // Simulate an API call to fetch restaurant info
    const fetchRestaurantInfo = async () => {
      // Replace this with your actual API call
      const response = await fetch(`http://localhost:5000/restaurants/${id}`);
      const data = await response.json();

      setResInfo(data || []);
    };

    fetchRestaurantInfo();
  }, []);
  const { name, cuisines, costForTwo } = resInfo || {};
  const { items } = resInfo?.menu?.[0] || {};
  const categories = resInfo?.menu?.filter((category) => category) || [];

  return (
    <div className="restaurant-menu">
      <h1>{name}'s Menu</h1>
      <p>Welcome to our menu!</p>

      {categories.map((category, index) => (
        <div key={category.category} className="menu-category">
          <RestaurantCategory
            category={category}
            showItems={index === showIndex ? true : false}
            setShowIndex={setShowIndex}
            index={index}
          />
        </div>
      ))}
    </div>
  );
};

export default RestaurantMenu;
