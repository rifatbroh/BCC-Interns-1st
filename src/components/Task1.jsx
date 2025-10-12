import React, { useState, useMemo } from "react";

const Task1 = () => {
  const [number, setNumber] = useState(0);
  const [theme, setTheme] = useState("light");

  const calculate = (num) => {
    console.log("slow calculation");
    let result = 1;
    for (let i = 1; i <= num; i++) {
      result *= i;
    }
    return result;
  };

  const val = useMemo(() => calculate(number), [number]);

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#f9f9f9" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h2>Task 1: Expensive Calculator</h2>
      <input
        type="text"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
        placeholder="Enter number"
      />
      <p>Factorial: {val}</p>

      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </div>
  );
};

export default Task1;
