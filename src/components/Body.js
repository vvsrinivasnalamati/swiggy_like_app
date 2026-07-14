import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:5000/restaurants");
      if (!response.ok) {
        throw new Error(`Network response was not ok ${response.statusText}`);
      }
      const data = await response.json();
      console.log("Fetched data:", data);
      setListOfRestaurants(data || []);
      setFilteredRestaurants(data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // 🔹 Extracted search function
  const handleSearch = () => {
    const filteredData = listOfRestaurants.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredRestaurants(filteredData);
  };
  const handleTopRatedFilter = () => {
    const filteredData = listOfRestaurants.filter(
      (restaurant) => restaurant.avgRating > 4.5,
    );
    setFilteredRestaurants(filteredData);
  };
  if (filteredRestaurants.length === 0 || listOfRestaurants.length === 0) {
    return <Shimmer />;
  }
  return (
    <div className="body-container">
      <div className="body-top-container">
        <div className="search-container">
          <input
            className="search-input"
            type="text"
            placeholder="Search for restaurants..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="search-button" onClick={handleSearch}>
            Search
          </button>
        </div>
        <div className="filter-top-rated">
          <button className="filter-button" onClick={handleTopRatedFilter}>
            Top Rated
          </button>
        </div>
      </div>
      <div className="cards-container">
        {filteredRestaurants.map((restaurant) => (
          <Link to={`/menu/${restaurant.id}`} key={restaurant.id}>
            <RestaurantCard data={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
