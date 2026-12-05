"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schemaTodo, type DataTodo } from "@/lib/schema-todo";
import { useTodos } from "@/contexts/todo-context";

export default function TodoForm() {
  const { tambahTodo } = useTodos();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DataTodo>({
    resolver: zodResolver(schemaTodo),
    defaultValues: { teks: "" },
  });

  const onSubmit = async (data: DataTodo) => {
    try {
      await tambahTodo(data.teks);
      reset();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Gagal menyimpan Todo ke server";
      setError("root.server", { message });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border rounded-lg p-4 shadow-sm mb-6"
    >
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Tulis tugas baru (minimal 3 karakter)..."
            aria-invalid={!!errors.teks}
            aria-describedby={errors.teks ? "error-tambah-teks" : undefined}
            className="flex-1 border rounded px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
            {...register("teks")}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded transition disabled:bg-blue-300"
          >
            {isSubmitting ? "Menyimpan…" : "Tambah"}
          </button>
        </div>

        {errors.teks && (
          <p id="error-tambah-teks" className="text-red-500 text-sm">
            {errors.teks.message}
          </p>
        )}

        {errors.root?.server && (
          <p className="text-red-600 text-sm font-medium">
            {errors.root.server.message}
          </p>
        )}
      </div>
    </form>
  );
}