// "use client";

// import { use } from "react";
// import Link from "next/link";
// import { TodoProvider, useTodos } from "@/contexts/todo-context";

// function DetailIsi({ id }: { id: string }) {
//   const { todos } = useTodos();
//   const todo = todos.find((item) => item.id === id);

//   if (!todo) {
//     return (
//       <div className="mx-auto max-w-xl px-6 py-12 text-center">
//         <p className="text-slate-500 mb-4">Tugas tidak ditemukan.</p>
//         <Link href="/todo" className="text-blue-600 hover:underline font-medium">
//           ← Kembali ke Daftar Todo
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <main className="mx-auto max-w-xl px-6 py-12">
//       <div className="bg-white border rounded-lg p-6 shadow-sm">
//         <h1 className="text-2xl font-bold text-slate-800 mb-4">Detail Tugas</h1>
//         <p className="text-lg text-slate-700 mb-4 font-medium">{todo.teks}</p>
//         <div className="flex gap-4 text-sm mb-6">
//           <span className="text-slate-500">
//             Status: <strong className={todo.selesai ? "text-green-600" : "text-amber-600"}>{todo.selesai ? "Selesai" : "Belum Selesai"}</strong>
//           </span>
//           <span className="text-slate-500">
//             Prioritas: <strong className="text-slate-700 capitalize">{todo.prioritas || "normal"}</strong>
//           </span>
//         </div>
//         <Link href="/todo" className="text-blue-600 hover:underline font-medium">
//           ← Kembali ke Daftar Todo
//         </Link>
//       </div>
//     </main>
//   );
// }

// export default function DetailPage({ params }: { params: Promise<{ id: string }> }) {
//   const resolvedParams = use(params);
//   return (
//     <TodoProvider>
//       <DetailIsi id={resolvedParams.id} />
//     </TodoProvider>
//   );
// }

"use client";

import { use } from "react";
import Link from "next/link";
import { TodoProvider, useTodos } from "@/contexts/todo-context";

function DetailIsi({ id }: { id: string }) {
  const { todos, sedangMemuat, error } = useTodos();

  if (sedangMemuat) {
    return <div className="text-center py-12 text-slate-500">Memuat daftar tugas dari server…</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500 font-medium">Error: {error}</div>;
  }

  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return (
      <div className="mx-auto max-w-xl px-6 py-12 text-center">
        <p className="text-slate-500 mb-4">Tugas tidak ditemukan.</p>
        <Link href="/todo" className="text-blue-600 hover:underline font-medium">
          ← Kembali ke Daftar Todo
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-12">
      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Detail Tugas</h1>
        <p className="text-lg text-slate-700 mb-4 font-medium">{todo.teks}</p>
        <div className="flex gap-4 text-sm mb-6">
          <span className="text-slate-500">
            Status:{" "}
            <strong className={todo.selesai ? "text-green-600" : "text-amber-600"}>
              {todo.selesai ? "Selesai" : "Belum Selesai"}
            </strong>
          </span>
          <span className="text-slate-500">
            Prioritas:{" "}
            <strong className="text-slate-700 capitalize">{todo.prioritas || "normal"}</strong>
          </span>
        </div>
        <Link href="/todo" className="text-blue-600 hover:underline font-medium">
          ← Kembali ke Daftar Todo
        </Link>
      </div>
    </main>
  );
}

export default function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  return (
    <TodoProvider>
      <DetailIsi id={resolvedParams.id} />
    </TodoProvider>
  );
}
