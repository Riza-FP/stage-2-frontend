
import { useState } from "react";
import { type Todo, useTodo } from "../context/TodoContext";
import { Check, X, Pencil, Trash } from "lucide-react";

interface TodoItemProps {
    todo: Todo;
}

function TodoItem({ todo }: TodoItemProps) {
    const { toggleTodo, deleteTodo, updateTodo, isLoading } = useTodo();
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        if (!editText.trim()) return;
        updateTodo(todo.id, editText);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(todo.text);
        setIsEditing(false);
    };

    // Handle Enter key to save
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSave();
        } else if (e.key === "Escape") {
            handleCancel();
        }
    };

    if (isEditing) {
        return (
            <div className="flex items-center p-3 border-b border-gray-100 bg-blue-50">
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 p-1 border border-blue-300 rounded mr-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    autoFocus
                />
                <div className="flex gap-1">
                    <button
                        onClick={handleSave}
                        className="p-1 text-green-600 hover:bg-green-100 rounded"
                        title="Save"
                    >
                        <Check className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleCancel}
                        className="p-1 text-gray-500 hover:bg-gray-200 rounded"
                        title="Cancel"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center p-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors group">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                disabled={isLoading}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
            />
            <span
                onClick={() => toggleTodo(todo.id)}
                className={`flex-1 ml-3 cursor-pointer select-none transition-all ${todo.completed ? "line-through text-gray-400" : "text-gray-700"
                    }`}
            >
                {todo.text}
            </span>

            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => {
                        setIsEditing(true);
                        setEditText(todo.text);
                    }}
                    disabled={isLoading}
                    className="p-1 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded disabled:opacity-50"
                    title="Edit"
                >
                    <Pencil className="w-4 h-4" />
                </button>
                <button
                    onClick={() => deleteTodo(todo.id)}
                    disabled={isLoading}
                    className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded disabled:opacity-50"
                    title="Delete"
                >
                    <Trash className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

export default TodoItem;
