import { useState } from "react";

export default function Batsman() {
  const [run, setRun] = useState(0);
  const handleSingle = () => {
    const updateRuns = run + 1;
    setRun(updateRuns);
  };
  const handleFour = () => {
    const updateRuns = run + 4;
    setRun(updateRuns);
  };
  const handleSix = () => {
    const updateRuns = run + 6;
    setRun(updateRuns);
  };

  return (
    <div>
      <h3>Player: Bangladeshi Batsman</h3>
      {run >= 50 && <p>Your Score: 50</p>}
      <h1>Score: {run} </h1>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
