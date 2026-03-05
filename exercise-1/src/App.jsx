import React, { useState } from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isSun,setsun]=useState(true);

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setsun(true);
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setsun(false);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    if(isSun){
      return "Sunny";
    }else{
      return "Rainy";
    }
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    if(isSun){
      return "sunny";
    }else{
      return "rainy";
    }
  }

  return (
    <main className={getBackgroundColor()}>
      <h1 >{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
