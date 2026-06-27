import React from 'react';
import { Link } from 'react-router-dom';
import './RestaurantCard.css';

function RestaurantCard(props) {
  let resData = props.restaurant.info;
  let imgSrc = "/images/" + resData.cloudinaryImageId + ".avif";

  return (
    <Link to={"/restaurant/" + resData.id} className="restaurant-card">
      <div className="card-img-container">
        <img src={imgSrc} alt="food" className="card-img" onError={(e) => e.target.src = '/images/food.jpeg'} />
      </div>
      <div className="card-content">
        <h3>{resData.name}</h3>
        <p style={{ fontWeight: 'bold', color: 'green' }}>Rating: {resData.avgRating}</p>
        <p style={{ fontSize: '14px', color: 'gray' }}>{resData.cuisines.join(", ")}</p>
        <p style={{ fontSize: '14px', color: 'gray' }}>{resData.costForTwo}</p>
      </div>
    </Link>
  );
}

export default RestaurantCard;
