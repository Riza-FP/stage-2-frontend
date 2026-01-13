
import { useState } from "react";
import TodoList from "./components/TodoList";
import "./App.css";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const DUMMY_TODOS: Todo[] = [
  { id: 1, text: "Learn React Basics", completed: true },
  { id: 2, text: "Build a Todo App", completed: false },
  { id: 3, text: "Master Props and State", completed: false },
  { id: 4, text: "Deploy to Netlify", completed: false },
];

function App() {
  const [todos, setTodos] = useState<Todo[]>(DUMMY_TODOS);

  const toggleComplete = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="app-container">
      <header>
        <h1>To-Do List</h1>
      </header>
      <main>
        <TodoList todos={todos} toggleComplete={toggleComplete} />
      </main>
    </div>
  );
}

export default App;
