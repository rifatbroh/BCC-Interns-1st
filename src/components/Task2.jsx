import React, { useState, useCallback } from "react";

const Child = React.memo(({ onIncrement }) => {
  console.log("Child Rendered");
  return <button onClick={onIncrement}>Increment from Child</button>;
});

const Task2 = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="p-10">
      <h2>Task 2: useCallback Practice</h2>
      <p>Count: {count}</p>
      <input
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Child onIncrement={increment} />
    </div>
  );
};

export default Task2;
