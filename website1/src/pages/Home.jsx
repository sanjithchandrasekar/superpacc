import React, { useState, useEffect } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import restaurantsData from '../data/Restaurant.json';
import './Home.css';

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  // load data when component mounts
  useEffect(() => {
    console.log("Fetching restaurants...");
    setRestaurants(restaurantsData);
    setLoading(false);
  }, []);

  if (loading == true) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="home-page container">
      <div className="restaurant-list-section">
        <h2 className="section-title">Restaurants with online food delivery in Noida</h2>

        {/* loop through restaurants and display them */}
        <div className="restaurant-grid">
          {restaurants.map(function(rest) {
            return <RestaurantCard key={rest.info.id} restaurant={rest} />;
          })}
        </div>
      </div>
    </div>
  );
}

export default Home;
