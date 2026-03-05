import React, { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [inputA,setA]=useState("");
  const [inputB,setB]=useState("");
  const [result,setResult]=useState("");

  /* You will need some function to handle the key pressed and button events */
  function onA (e){
    if(!isNaN(e.target.value)){
      setA(e.target.value);
    }
  }
  function onB (e){
    if(!isNaN(e.target.value)){
      setB(e.target.value);
    }
  }

  function compute(){
    setResult(Number(inputA)+Number(inputB));
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} />
      <button onClick={compute}>Compute</button>
    </main>
  );
}

export default App;
