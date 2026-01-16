
import { createContext, useContext, useState, type ReactNode } from 'react';

// Define the shape of a Todo item
export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

// Define the shape of the Context
interface TodoContextType {
    todos: Todo[];
    addTodo: (text: string) => void;
    updateTodo: (id: number, text: string) => void;
    toggleTodo: (id: number) => void;
    deleteTodo: (id: number) => void;
    isLoading: boolean;
    isAdding: boolean;
}

// Create the context with a default undefined value
const TodoContext = createContext<TodoContextType | undefined>(undefined);

// Define dummy data for initial state
const DUMMY_TODOS: Todo[] = [
    { id: 1, text: "Learn React Context", completed: false },
    { id: 2, text: "Master CRUD Operations", completed: false },
    { id: 3, text: "Implement Optimistic Updates", completed: false },
];

export function TodoProvider({ children }: { children: ReactNode }) {
    const [todos, setTodos] = useState<Todo[]>(DUMMY_TODOS);
    const [isLoading, setIsLoading] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    // Optimistic Add
    const addTodo = (text: string) => {
        // 1. Update UI immediately
        const newTodo: Todo = {
            id: Date.now(), // Temporary ID using timestamp
            text,
            completed: false,
        };
        setTodos((prev) => [...prev, newTodo]);

        // 2. Simulate API Call (Background)
        setIsLoading(true);
        setIsAdding(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsAdding(false);
        }, 1500);
    };

    // Optimistic Toggle
    const toggleTodo = (id: number) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    // Optimistic Update
    const updateTodo = (id: number, text: string) => {
        setTodos((prev) =>
            prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
        );

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 1500);
    };

    // Optimistic Delete
    const deleteTodo = (id: number) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 1500);
    };

    return (
        <TodoContext.Provider value={{ todos, addTodo, updateTodo, toggleTodo, deleteTodo, isLoading, isAdding }}>
            {children}
        </TodoContext.Provider>
    );
}

// Custom hook to use the context easily
export function useTodo() {
    const context = useContext(TodoContext);
    if (context === undefined) {
        throw new Error('useTodo must be used within a TodoProvider');
    }
    return context;
}
