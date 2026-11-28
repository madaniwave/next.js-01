"use client";

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import type { Todo } from "@/types/todo";
import { muatTodo, simpanTodo } from "@/lib/todo-storage";

type TodoContextType = {
  todos: Todo[];
  tambahTodo: (teks: string, prioritas?: "normal" | "penting") => void;
  toggleTodo: (id: string) => void;
  hapusTodo: (id: string) => void;
  jumlahBelumSelesai: number;
};

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    setTodos(muatTodo());
  }, []);

  useEffect(() => {
    simpanTodo(todos);
  }, [todos]);

  const tambahTodo = useCallback((teks: string, prioritas: "normal" | "penting" = "normal") => {
    if (!teks.trim()) return;
    const todoBaru: Todo = {
      id: Date.now().toString(),
      teks,
      selesai: false,
      prioritas,
    };
    setTodos((prev) => [todoBaru, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, selesai: !item.selesai } : item))
    );
  }, []);

  const hapusTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const jumlahBelumSelesai = useMemo(() => {
    return todos.filter((item) => !item.selesai).length;
  }, [todos]);

  return (
    <TodoContext.Provider value={{ todos, tambahTodo, toggleTodo, hapusTodo, jumlahBelumSelesai }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos harus digunakan di dalam TodoProvider");
  }
  return context;
}