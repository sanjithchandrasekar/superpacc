import React from 'react';

function MenuItem(props) {
  let itemInfo = props.item.card.info;
  
  let price = itemInfo.defaultPrice;
  if (!price) {
    price = itemInfo.price;
  }
  price = price / 100; // convert to rupees

  let image = "/images/food.jpeg";
  if (itemInfo.imageId) {
    image = "/images/" + itemInfo.imageId + ".avif";
  } else if (itemInfo.imgName) {
    image = "/images/" + itemInfo.imgName;
  }

  return (
    <div style={{ display: 'flex', borderBottom: '1px solid #ccc', padding: '20px 0' }}>
      <div style={{ flex: 1, paddingRight: '20px' }}>
        <h3 style={{ margin: '0 0 5px 0' }}>{itemInfo.name}</h3>
        <p style={{ fontWeight: 'bold', margin: '0 0 10px 0' }}>Price: Rs. {price}</p>
        <p style={{ color: 'gray', fontSize: '14px', lineHeight: '1.4' }}>{itemInfo.description}</p>
      </div>
      <div>
        <img 
          src={image} 
          alt="menu item" 
          style={{ width: '130px', height: '130px', borderRadius: '10px', objectFit: 'cover' }} 
          onError={(e) => e.target.src = '/images/food.jpeg'} 
        />
      </div>
    </div>
  );
}

export default MenuItem;
