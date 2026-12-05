"use client";

import type { Todo } from "@/types/todo";
import TodoItemRhf from "./todo-item-rhf";

type TodoListRhfProps = {
  todos: Todo[];
  saatEdit: (id: string, teks: string, selesai: boolean) => Promise<void>;
};

export default function TodoListRhf({ todos, saatEdit }: TodoListRhfProps) {
  if (todos.length === 0) {
    return (
      <p className="text-center text-slate-500 py-8">
        Belum ada tugas. Silakan tambahkan tugas baru di atas.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItemRhf key={todo.id} todo={todo} saatEdit={saatEdit} />
      ))}
    </ul>
  );
}
