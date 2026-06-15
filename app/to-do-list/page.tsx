"use client";

import { useState } from "react";
import Link from "next/link";
import "../globals.css";

export default function ToDoList() {
    const [todos, setTodos] = useState<string[]>([]);
    const [todo, setTodo] = useState<string>("");

    const addTodo = () => {
        if (todo.trim() === "") return;
        setTodos([...todos, todo]);
        setTodo("");
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    return (
        <main
            className="min-h-screen p-8"
            
        >
            <div className="max-w-2xl mx-auto">
                {/* Translucent Card Container */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-white mb-2">
                            To-Do List
                        </h1>
                        <p className="text-white/80">
                            Stay organized and productive
                        </p>
                    </div>

                    {/* Input Section */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium text-white/90 mb-2">
                            Add a new task
                        </label>
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={todo}
                                onChange={(e) => setTodo(e.target.value)}
                                onKeyPress={handleKeyPress}
                                className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-white/50"
                                placeholder="What needs to be done?"
                            />
                            <button
                                onClick={addTodo}
                                className="px-6 py-2 hover:bg-blue-600 text-white rounded-lg border border-solid border-black/[.08] px-5 transition-colors dark:border-white dark:hover:bg-white/[.2] md:w-[158px]"
                            >
                                Add Task
                            </button>
                        </div>
                    </div>

                    {/* Stats Bar */}
                    <div className="flex justify-between items-center mb-6 px-2">
                        <div className="text-sm text-white/70">
                            Total tasks: {todos.length}
                        </div>
                        <div className="text-sm text-white/70">
                            Completed: 0 / {todos.length}
                        </div>
                        {todos.length > 0 && (
                            <button
                                onClick={() => setTodos([])}
                                className="text-sm text-red-300 hover:text-red-100 transition-colors"
                            >
                                Clear All
                            </button>
                        )}
                    </div>

                    {/* Todo List */}
                    {todos.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-white/70">
                                No tasks yet. Add your first task above!
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {todos.map((value, index) => (
                                <div
                                    key={index}
                                    className="group flex items-center justify-between p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/10"
                                >
                                    <div className="flex items-center gap-3 flex-1">
                                        <input
                                            type="checkbox"
                                            className="w-5 h-5 rounded border-white/30 bg-white/20 cursor-pointer"
                                        />
                                        <span className="text-white text-lg">
                                            {value}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => setTodos(todos.filter((_, i) => i !== index))}
                                        className="opacity-0 group-hover:opacity-100 text-red-300 hover:text-red-100 transition-all duration-200 px-3 py-1"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Footer Quote */}
                    <div className="mt-8 pt-6 border-t border-white/20 text-center">
                        <p className="text-white/50 text-sm italic">
                            "The secret of getting ahead is getting started."
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}