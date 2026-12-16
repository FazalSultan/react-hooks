import { useCallback, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
    console.log("Rendered");
  }, []);
  return (
    <div>
      <h3>counter is: {count}</h3>
      <button onClick={increment}>Incremet</button>
    </div>
  );
};

export default Counter;
