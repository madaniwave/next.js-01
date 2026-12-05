"use client";

import Link from "next/link";
import type { Todo } from "@/types/todo";
import { useTodos } from "@/contexts/todo-context";

export default function TodoItem({ todo }: { todo: Todo }) {
  const { toggleTodo, hapusTodo } = useTodos();

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg border bg-white shadow-sm transition ${todo.selesai ? "opacity-60 bg-slate-50" : ""}`}
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.selesai}
          onChange={() => toggleTodo(todo.id)}
          className="w-5 h-5 accent-blue-600 cursor-pointer"
        />
        <div>
          <span
            className={`font-medium ${todo.selesai ? "line-through text-slate-400" : "text-slate-700"}`}
          >
            {todo.teks}
          </span>
          {todo.prioritas === "penting" && (
            <span className="ml-2 text-xs bg-red-100 text-red-600 font-semibold px-2 py-0.5 rounded-full">
              Penting
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link
          href={`/todo/${todo.id}`}
          className="text-sm text-blue-600 hover:underline font-medium"
        >
          Detail
        </Link>
        <button
          onClick={() => hapusTodo(todo.id)}
          className="text-sm text-red-500 hover:text-red-700 font-medium"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}
