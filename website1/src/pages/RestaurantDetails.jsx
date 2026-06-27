import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MenuItem from '../components/MenuItem';
import restaurantsData from '../data/Restaurant.json';
import menuData from '../data/menu.json';
import './RestaurantDetails.css';

function RestaurantDetails() {
  let params = useParams();
  let id = params.id;
  
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    // find the restaurant by id
    let currentRestaurant = null;
    for (let i = 0; i < restaurantsData.length; i++) {
      if (restaurantsData[i].info.id == id) {
        currentRestaurant = restaurantsData[i];
      }
    }
    
    // if not found, just show the first one
    if (currentRestaurant == null) {
      currentRestaurant = restaurantsData[0];
    }
    
    setRestaurant(currentRestaurant);

    // getting all menu items from json
    let itemsArray = [];
    for (let i = 0; i < menuData.length; i++) {
      let category = menuData[i];
      if (category.card && category.card.card && category.card.card.itemCards) {
        let cards = category.card.card.itemCards;
        for (let j = 0; j < cards.length; j++) {
          itemsArray.push(cards[j]);
        }
      }
    }
    
    setMenuItems(itemsArray);
  }, [id]);

  if (restaurant == null) {
    return <h1 style={{ textAlign: "center", marginTop: "50px" }}>Loading restaurant...</h1>;
  }

  return (
    <div className="container" style={{ paddingTop: '20px' }}>
      <div className="breadcrumb">
        Home / Noida / {restaurant.info.name}
      </div>

      <div className="res-header">
        <h1>{restaurant.info.name}</h1>
        <p>{restaurant.info.cuisines.join(', ')}</p>
        <p>{restaurant.info.locality}</p>
        <p>Rating: {restaurant.info.avgRating} ({restaurant.info.totalRatingsString} ratings)</p>
        <p>Cost: {restaurant.info.costForTwo}</p>
      </div>

      <hr style={{ margin: "20px 0" }} />

      <div className="menu-container">
        <h2>Menu</h2>
        {menuItems.map(function(item, index) {
          return <MenuItem key={index} item={item} />;
        })}
      </div>
    </div>
  );
}

export default RestaurantDetails;
