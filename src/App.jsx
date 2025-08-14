import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import "./App.css";

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen p-4 bg-gray-400">
      <h1 className="text-4xl font-bold mb-4">AJ Todo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
};

export default App;
