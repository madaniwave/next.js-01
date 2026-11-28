// "use client";

// import { useState } from "react";
// import { useTodos } from "@/contexts/todo-context";

// export default function TodoForm() {
//   const [teks, setTeks] = useState("");
//   const [prioritas, setPrioritas] = useState<"normal" | "penting">("normal");
//   const { tambahTodo } = useTodos();

//   function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     if (!teks.trim()) return;
//     tambahTodo(teks, prioritas);
//     setTeks("");
//     setPrioritas("normal");
//   }

//   return (
//     <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg border shadow-sm mb-6 flex flex-col gap-3">
//       <div className="flex gap-2">
//         <input
//           type="text"
//           value={teks}
//           onChange={(e) => setTeks(e.target.value)}
//           placeholder="Tulis tugas baru..."
//           className="flex-1 border rounded-lg px-4 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition">
//           Tambah
//         </button>
//       </div>
//       <div className="flex items-center gap-2 text-sm text-slate-600">
//         <span>Prioritas:</span>
//         <select
//           value={prioritas}
//           onChange={(e) => setPrioritas(e.target.value as "normal" | "penting")}
//           className="border rounded-md px-2 py-1 text-slate-700 focus:outline-none"
//         >
//           <option value="normal">Normal</option>
//           <option value="penting">Penting 🔥</option>
//         </select>
//       </div>
//     </form>
//   );
// }

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTodos } from "@/contexts/todo-context";

type FormInput = {
  teks: string;
  prioritas: "normal" | "penting";
};

export default function TodoForm() {
  const { tambahTodo } = useTodos();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInput>();

  const onSubmit = async (data: FormInput) => {
    try {
      setApiError(null);
      await tambahTodo(data.teks, data.prioritas);
      reset();
    } catch (err: any) {
      setApiError(err.message || "Gagal mengirim data ke server");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border rounded-lg p-4 shadow-sm mb-6"
    >
      <div className="flex flex-col gap-3">
        <div>
          <input
            type="text"
            placeholder="Tulis tugas baru (minimal 3 karakter)..."
            className="w-full border rounded px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
            {...register("teks", {
              required: "Tugas tidak boleh kosong",
              minLength: {
                value: 3,
                message: "Teks minimal harus 3 karakter",
              },
              validate: (val) => val.trim().length >= 3 || "Teks tidak boleh spasi kosong saja",
            })}
          />
          {errors.teks && <p className="text-red-500 text-sm mt-1">{errors.teks.message}</p>}
        </div>

        <div className="flex items-center gap-4">
          <select
            className="border rounded px-3 py-2 text-slate-700 bg-white"
            {...register("prioritas")}
          >
            <option value="normal">Normal</option>
            <option value="penting">Penting</option>
          </select>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded transition disabled:bg-blue-300"
          >
            {isSubmitting ? "Mengirim…" : "Tambah"}
          </button>
        </div>

        {apiError && <p className="text-red-600 text-sm font-medium">Error Server: {apiError}</p>}
      </div>
    </form>
  );
}
