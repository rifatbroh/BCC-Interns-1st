import { useState, useMemo, useCallback, memo } from "react";

const Child = memo(({ onIncrement, doubleCount }) => {
  console.log("Child Rendered ");
  return (
    <div>
      <p>Double Count: {doubleCount}</p>
      <button onClick={onIncrement} className="border-1">Increment</button>
    </div>
  );
});

const Task4 = () => {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");

  const doubleCount = useMemo(() => {
    console.log("Calculating double count ");
    return count * 2;
  }, [count]);

  const increment = useCallback(() => { setCount((prev) => prev + 1); }, []);

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#222",
        color: theme === "light" ? "#000" : "#fff",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>Combined Optimization</h2>
      <p>Count: {count}</p>
      <Child onIncrement={increment} doubleCount={doubleCount} />

      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </div>
  );
};

export default Task4;
