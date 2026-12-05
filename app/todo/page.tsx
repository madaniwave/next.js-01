"use client";

import { TodoProvider } from "@/contexts/todo-context";
import TodoApp from "./_components/todo-app";

export default function TodoPage() {
  return (
    <TodoProvider>
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          Aplikasi Todo Daffa
        </h1>
        <TodoApp />
      </main>
    </TodoProvider>
  );
}