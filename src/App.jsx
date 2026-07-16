import React, { useState } from "react";
const App = () => {
  const [num, setnum] = useState(0);

  function increaseNum() {
    console.log("increasing");
    setnum(num + 1);
  }

  function decreaseNum() {
    console.log("decreasing");
    setnum(num - 1);
  }
  function jumpNum() {
    console.log("jump by 5");
    setnum(num + 5);
  }
  return (
    <div>
      <h1>{num}</h1>

      <button onClick={increaseNum}>increase </button>
      <button onClick={decreaseNum}> decrease </button>
      <button onClick={jumpNum}> jump by 5</button>
    </div>
  );
};
export default App;
