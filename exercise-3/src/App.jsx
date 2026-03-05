import React from "react";
import {useState} from "react"
function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [valueA, setvalueA] = useState("")
  const [valueB, setvalueB] = useState("")
  const [result, setresult] = useState("")
  
  /* You will need some function to handle the key pressed and button events */
  function onA(event){
    setvalueA(event.target.value)
  }
  function onB(event){
    setvalueB(event.target.value)
  }
  function plus(){
    const intA = parseInt(valueA);
    const intB = parseInt(valueB);
    setresult(intA + intB);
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
      <button onClick={plus}>Compute</button>
    </main>
  );
}

export default App;
