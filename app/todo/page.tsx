// import { TodoProvider } from "@/contexts/todo-context";
// import TodoForm from "./_components/todo-form";
// import TodoList from "./_components/todo-list";

// export default function TodoPage() {
//   return (
//     <TodoProvider>
//       <main className="mx-auto max-w-2xl px-6 py-10">
//         <h1 className="text-3xl font-bold text-slate-800 mb-6">Aplikasi Todo Daffa</h1>
//         <TodoForm />
//         <TodoList />
//       </main>
//     </TodoProvider>
//   );
// }

// "use client";

// import { TodoProvider, useTodos } from "@/contexts/todo-context";
// import TodoForm from "./_components/todo-form";
// import TodoList from "./_components/todo-list";

// function TodoContent() {
//   const { sedangMemuat, error } = useTodos();

//   if (sedangMemuat) {
//     return <div className="text-center py-10 text-slate-500">Memuat daftar tugas dari server…</div>;
//   }

//   if (error) {
//     return <div className="text-center py-10 text-red-500 font-medium">Error: {error}</div>;
//   }

//   return (
//     <>
//       <TodoForm />
//       <TodoList />
//     </>
//   );
// }

// export default function TodoPage() {
//   return (
//     <TodoProvider>
//       <main className="mx-auto max-w-2xl px-6 py-10">
//         <h1 className="text-3xl font-bold text-slate-800 mb-6">Aplikasi Todo Daffa</h1>
//         <TodoContent />
//       </main>
//     </TodoProvider>
//   );
// }

"use client";

import { TodoProvider } from "@/contexts/todo-context";
import TodoApp from "./_components/todo-app";

export default function TodoPage() {
  return (
    <TodoProvider>
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Aplikasi Todo Daffa</h1>
        <TodoApp />
      </main>
    </TodoProvider>
  );
}
