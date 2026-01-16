
import TodoList from "./components/TodoList";
import { TodoForm } from "./components/TodoForm";
import { TodoProvider } from "./context/TodoContext";

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
          <header className="mb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-800">To-Do List</h1>
            <p className="text-gray-500">Managed with React Context</p>
          </header>
          <main>
            <TodoForm />
            <TodoList />
          </main>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
