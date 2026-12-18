import React, { useState } from "react";
import './../styles/App.css';

const App = () => {
  const [isParaDisplay,setIsParaDisplay] = useState(false);
  const handleDisplay = () => {
    if(isParaDisplay){
      setIsParaDisplay(false);
    }else{
      setIsParaDisplay(true);
    }
  }
  return (
    <div className="App" id="main">
      <p id="para" className={isParaDisplay ? "show" : "hide"}>Hello, I've learnt to use the full-stack evaluation tool. This makes me so happy</p>
      <button id="click" onClick={()=>handleDisplay()}>Click</button>
    </div>
  );
}

export default App
