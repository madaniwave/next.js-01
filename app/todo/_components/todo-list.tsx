"use client";

import { useTodos } from "@/contexts/todo-context";
import TodoItem from "./todo-item";

export default function TodoList() {
  const { todos } = useTodos();

  if (todos.length === 0) {
    return (
      <div className="text-center py-10 text-slate-400">
        Belum ada tugas. Yuk, tambah tugas pertamamu di atas! ✨
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
