import React, { useState, memo } from "react";

const UserCard = memo(({ name, age }) => {
  console.log("UserCard Rendered");
  return (
    <div className="border p-4 my-4">
      <h3>{name}</h3>
      <p>Age: {age}</p>
    </div>
  );
});

const Task3 = () => {
  const [counter, setCounter] = useState(0);
  const [user] = useState({ name: "Aahil Rayhan", age: 22 });

  return (
    <div style={{ padding: "20px" }}>
      <h2>React memo Practice</h2>
      <button onClick={() => setCounter(counter + 1)}>Increment Counter</button>
      <p>Counter: {counter}</p>

      <UserCard name={user.name} age={user.age} />
    </div>
  );
};

export default Task3;
