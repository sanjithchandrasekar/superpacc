import React from 'react';

function CounterDisplay({ name, value }) {
  let c = "";
  if (value < 0) c = "Negative";
  else if (value === 0) c = "";
  else c = "Positive";

  return (
    <div className="counter-display">
      <h2>{name} : {value}</h2>
      <h3>{c}</h3>
    </div>
  );
}

export default CounterDisplay;
