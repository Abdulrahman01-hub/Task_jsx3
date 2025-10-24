import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoTable from "./TodoTable";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (task) => {
    setTodos([...todos, task]);
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <TodoForm addTodo={addTodo} />
      <TodoTable todos={todos} removeTodo={removeTodo} />
    </div>
  );
}

export default App;