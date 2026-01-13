
import TodoItem from "./TodoItem";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TodoListProps {
    todos: Todo[];
    toggleComplete: (id: number) => void;
}

function TodoList({ todos, toggleComplete }: TodoListProps) {
    return (
        <div>
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} toggleComplete={toggleComplete} />
            ))}
        </div>
    );
}

export default TodoList;
