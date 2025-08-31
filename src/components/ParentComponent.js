import React, { useState, createContext, useContext } from "react";

// 1. Create a Context
const NameContext = createContext();

function ParentComponent() { // Provides the Context
  const [name, setName] = useState("John");

  return (
    <NameContext.Provider value={{ name, setName }}>
      <InputComponent />
      <Greeting />
    </NameContext.Provider>
  );
}

function InputComponent() {  // Consumes the Context
  const { setName } = useContext(NameContext);

  return (
    <input
      type="text"
      placeholder="Enter name"
      onChange={(e) => setName(e.target.value)}
    />
  );
}

function Greeting() {  // Consumes the Context
  const { name } = useContext(NameContext);

  return <h1>Hello, {name}!</h1>;
}

export default ParentComponent;
