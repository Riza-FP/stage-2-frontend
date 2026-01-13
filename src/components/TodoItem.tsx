
interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TodoItemProps {
    todo: Todo;
    toggleComplete: (id: number) => void;
}

function TodoItem({ todo, toggleComplete }: TodoItemProps) {
    return (
        <div>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
            />
            <span
                onClick={() => toggleComplete(todo.id)}
            >
                {todo.completed ? <s>{todo.text}</s> : todo.text}
            </span>
        </div>
    );
}

export default TodoItem;
