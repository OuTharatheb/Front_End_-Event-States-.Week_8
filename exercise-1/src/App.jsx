import React from "react";
import {useState} from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isRaining, setIsRaining] = useState(false);
  function onSunClick() {
    setIsRaining(false);
  }

  function onRainClick() {
    setIsRaining(true);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
  if(isRaining) return "Rain Time";
      return 'Sun Time'
    }
  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
  if(isRaining) return "rainy"
      return "sunny"
  }
  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
  
}
export default App;
