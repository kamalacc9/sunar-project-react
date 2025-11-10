import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import counter from "./counter";
import Counter from "./counter";
import Batsman from "./batsman";

function App() {
  const [count, setCount] = useState(0);
  function handleClick() {
    alert("I am clicked");
  }
  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };
  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>
    </>
  );
}

export default App;
