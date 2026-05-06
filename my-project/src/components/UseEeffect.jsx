import React, { useEffect, useState } from "react";

function UseEffect() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <div>
      <h2>useEffect Hook</h2>
      <p>Timer: {time} sec</p>
    </div>
  );
}

export default UseEffect;