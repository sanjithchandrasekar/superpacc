import React from 'react';

function CounterButtons({ onIncrement, onDecrement }) {
  return (
    <div className="counter-buttons">
      <button className="i" onClick={onIncrement}>inc</button>
      <button className="d" onClick={onDecrement}>dec</button>
    </div>
  );
}

export default CounterButtons;
