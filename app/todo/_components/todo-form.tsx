"use client";

import { useState } from "react";
import { useTodos } from "@/contexts/todo-context";

export default function TodoForm() {
  const [teks, setTeks] = useState("");
  const [prioritas, setPrioritas] = useState<"normal" | "penting">("normal");
  const { tambahTodo } = useTodos();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!teks.trim()) return;
    tambahTodo(teks, prioritas);
    setTeks("");
    setPrioritas("normal");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg border shadow-sm mb-6 flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Tulis tugas baru..."
          className="flex-1 border rounded-lg px-4 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition">
          Tambah
        </button>
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <span>Prioritas:</span>
        <select
          value={prioritas}
          onChange={(e) => setPrioritas(e.target.value as "normal" | "penting")}
          className="border rounded-md px-2 py-1 text-slate-700 focus:outline-none"
        >
          <option value="normal">Normal</option>
          <option value="penting">Penting 🔥</option>
        </select>
      </div>
    </form>
  );
}