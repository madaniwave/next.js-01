"use client";

import { useTodos } from "@/contexts/todo-context";
import TodoForm from "./todo-form";
import TodoListRhf from "./todo-list-rhf";

export default function TodoApp() {
  const { todos, editTodo, sedangMemuat, error } = useTodos();

  if (sedangMemuat) {
    return (
      <div className="text-center py-10 text-slate-500">
        Memuat daftar tugas dari server…
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500 font-medium">
        Error: {error}
      </div>
    );
  }

  return (
    <>
      <TodoForm />
      <TodoListRhf todos={todos} saatEdit={editTodo} />
    </>
  );
}