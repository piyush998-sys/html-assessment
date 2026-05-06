import React, { useState } from "react";

function UseState() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>useState Hook</h2>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />
      <p>Your Name: {name}</p>
    </div>
  );
}

export default UseState;