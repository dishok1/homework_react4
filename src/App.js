import "./App.css";
import { useState } from "react";
import ToDo from "./ToDo";

function App() {
  const [isShowTimer, setIsShowTimer] = useState(true);
  return (
    <div className="App">
      <header className="App-header">
        <button onClick={() => setIsShowTimer((prev) => !prev)}>
          {isShowTimer ? "Hide Timer" : "Show Timer"}
        </button>
        {isShowTimer && <ToDo />}
      </header>
    </div>
  );
}

export default App;
