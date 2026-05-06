import React from "react";
import Props from "./components/Props.jsx";
import State from "./components/State.jsx";
import UseState from "./components/UseState.jsx";
import UseEffect from "./components/UseEeffect.jsx";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Concepts Demo</h1>

      <Props name="Piyush" course="BCA" />
      <State />
      <UseState />
      <UseEffect />
    </div>
  );
}

export default App;