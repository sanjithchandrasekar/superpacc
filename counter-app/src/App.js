import React, { useState, useEffect } from 'react';
import './App.css';
import CounterDisplay from './CounterDisplay';
import CounterButtons from './CounterButtons';

function App() {
  const [val, setVal] = useState(0);

  const increment = () => {
    setVal(val + 1);
  };

  const decrement = () => {
    setVal(val - 1);
  };

  useEffect(() => {
    if (val < 0) {
      let timer = setTimeout(() => {
        console.log("changed");
        setVal(0);
      }, 2000);
      return () => {
        clearTimeout(timer);
      }
    }
  }, [val]);

  return (
    <div className="App">
      <div className="counter">
        <CounterDisplay name="Counter Value" value={val} />
        <CounterButtons onIncrement={increment} onDecrement={decrement} />
      </div>
    </div>
  );
}

export default App;
