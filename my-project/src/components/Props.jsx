import React from "react";

function Props(props) {
  return (
    <div>
      <h2>Props Demo</h2>
      <p>Name: {props.name}</p>
      <p>Course: {props.course}</p>
    </div>
  );
}

export default Props;