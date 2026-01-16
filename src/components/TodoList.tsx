
import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";

function TodoList() {
    // Access global state directly
    const { todos } = useTodo();

    if (todos.length === 0) {
        return <p className="text-center text-gray-400 mt-4">No tasks yet. Add one above!</p>;
    }

    return (
        <div className="bg-white rounded-md border border-gray-100 divide-y divide-gray-100">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
}

export default TodoList;
