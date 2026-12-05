"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schemaTodo, type DataTodo } from "@/lib/schema-todo";
import type { Todo } from "@/types/todo";
import { useTodos } from "@/contexts/todo-context";

type TodoItemRhfProps = {
  todo: Todo;
  saatEdit: (id: string, teks: string, selesai: boolean) => Promise<void>;
};

export default function TodoItemRhf({ todo, saatEdit }: TodoItemRhfProps) {
  const { toggleTodo, hapusTodo } = useTodos();
  const [sedangEdit, setSedangEdit] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DataTodo>({
    resolver: zodResolver(schemaTodo),
    defaultValues: { teks: todo.teks },
  });

  function bukaFormEdit() {
    reset({ teks: todo.teks });
    setSedangEdit(true);
  }

  function batalEdit() {
    reset({ teks: todo.teks });
    setSedangEdit(false);
  }

  const onSubmitEdit = async (data: DataTodo) => {
    try {
      await saatEdit(todo.id, data.teks, todo.selesai);
      setSedangEdit(false);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Gagal memperbarui Todo";
      setError("root.server", { message });
    }
  };

  if (sedangEdit) {
    return (
      <li className="bg-white border rounded-lg p-4 shadow-sm">
        <form onSubmit={handleSubmit(onSubmitEdit)} className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              type="text"
              aria-invalid={!!errors.teks}
              aria-describedby={
                errors.teks ? `error-edit-${todo.id}` : undefined
              }
              className="flex-1 border rounded px-3 py-1.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              {...register("teks")}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-3 py-1.5 rounded disabled:bg-green-300"
            >
              {isSubmitting ? "Menyimpan…" : "Simpan"}
            </button>
            <button
              type="button"
              onClick={batalEdit}
              disabled={isSubmitting}
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-medium px-3 py-1.5 rounded"
            >
              Batal
            </button>
          </div>

          {errors.teks && (
            <p id={`error-edit-${todo.id}`} className="text-red-500 text-sm">
              {errors.teks.message}
            </p>
          )}

          {errors.root?.server && (
            <p className="text-red-600 text-sm font-medium">
              {errors.root.server.message}
            </p>
          )}
        </form>
      </li>
    );
  }

  return (
    <li className="flex items-center justify-between bg-white border rounded-lg p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.selesai}
          onChange={() => toggleTodo(todo.id)}
          className="h-4 w-4 rounded border-slate-300"
        />
        <span
          className={
            todo.selesai ? "line-through text-slate-400" : "text-slate-800"
          }
        >
          {todo.teks}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={bukaFormEdit}
          className="text-sm text-amber-600 hover:underline font-medium"
        >
          Edit
        </button>
        <Link
          href={`/todo/${todo.id}`}
          className="text-sm text-blue-600 hover:underline font-medium"
        >
          Detail
        </Link>
        <button
          type="button"
          onClick={() => hapusTodo(todo.id)}
          className="text-sm text-red-500 hover:underline font-medium"
        >
          Hapus
        </button>
      </div>
    </li>
  );
}