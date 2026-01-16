import { useState } from "react";
import { useTodo } from "../context/TodoContext";

export function TodoForm() {
    const [text, setText] = useState("");
    const { addTodo, isLoading, isAdding } = useTodo();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;

        addTodo(text);
        setText(""); // Clear input
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What needs to be done?"
                className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                type="submit"
                disabled={isLoading}
                className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-70 disabled:cursor-not-allowed transition-colors ${isLoading ? 'cursor-not-allowed opacity-70' : ''}`}
            >
                {isAdding ? "Adding..." : "Add"}
            </button>
        </form>
    );
}
