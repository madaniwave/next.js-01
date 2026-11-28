// "use client";

// import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
// import type { ReactNode } from "react";
// import type { Todo } from "@/types/todo";
// import { muatTodo, simpanTodo } from "@/lib/todo-storage";

// type TodoContextType = {
//   todos: Todo[];
//   tambahTodo: (teks: string, prioritas?: "normal" | "penting") => void;
//   toggleTodo: (id: string) => void;
//   hapusTodo: (id: string) => void;
//   jumlahBelumSelesai: number;
// };

// const TodoContext = createContext<TodoContextType | null>(null);

// export function TodoProvider({ children }: { children: ReactNode }) {
//   const [todos, setTodos] = useState<Todo[]>([]);

//   useEffect(() => {
//     setTodos(muatTodo());
//   }, []);

//   useEffect(() => {
//     simpanTodo(todos);
//   }, [todos]);

//   const tambahTodo = useCallback((teks: string, prioritas: "normal" | "penting" = "normal") => {
//     if (!teks.trim()) return;
//     const todoBaru: Todo = {
//       id: Date.now().toString(),
//       teks,
//       selesai: false,
//       prioritas,
//     };
//     setTodos((prev) => [todoBaru, ...prev]);
//   }, []);

//   const toggleTodo = useCallback((id: string) => {
//     setTodos((prev) =>
//       prev.map((item) => (item.id === id ? { ...item, selesai: !item.selesai } : item))
//     );
//   }, []);

//   const hapusTodo = useCallback((id: string) => {
//     setTodos((prev) => prev.filter((item) => item.id !== id));
//   }, []);

//   const jumlahBelumSelesai = useMemo(() => {
//     return todos.filter((item) => !item.selesai).length;
//   }, [todos]);

//   return (
//     <TodoContext.Provider value={{ todos, tambahTodo, toggleTodo, hapusTodo, jumlahBelumSelesai }}>
//       {children}
//     </TodoContext.Provider>
//   );
// }

// export function useTodos() {
//   const context = useContext(TodoContext);
//   if (!context) {
//     throw new Error("useTodos harus digunakan di dalam TodoProvider");
//   }
//   return context;
// }

// "use client";

// import { createContext, useContext, useState, useEffect, ReactNode } from "react";
// import type { Todo } from "@/types/todo";
// import { bacaTodos } from "@/lib/todo-api";

// type TodoContextType = {
//   todos: Todo[];
//   sedangMemuat: boolean;
//   error: string | null;
//   tambahTodo: (teks: string, prioritas?: "normal" | "penting") => void;
//   toggleTodo: (id: string) => void;
//   hapusTodo: (id: string) => void;
//   jumlahBelumSelesai: number;
// };

// const TodoContext = createContext<TodoContextType | null>(null);

// export function TodoProvider({ children }: { children: ReactNode }) {
//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     async function ambilData() {
//       try {
//         setSedangMemuat(true);
//         const data = await bacaTodos("nami");
//         setTodos(data);
//         setError(null);
//       } catch (err: any) {
//         setError(err.message || "Terjadi kesalahan saat memuat data");
//       } finally {
//         setSedangMemuat(false);
//       }
//     }
//     ambilData();
//   }, []);

//   function tambahTodo(teks: string, prioritas: "normal" | "penting" = "normal") {
//     const todoBaru: Todo = {
//       id: Date.now().toString(),
//       teks,
//       selesai: false,
//       prioritas,
//     };
//     setTodos((prev) => [todoBaru, ...prev]);
//   }

//   function toggleTodo(id: string) {
//     setTodos((prev) =>
//       prev.map((todo) => (todo.id === id ? { ...todo, selesai: !todo.selesai } : todo))
//     );
//   }

//   function hapusTodo(id: string) {
//     setTodos((prev) => prev.filter((todo) => todo.id !== id));
//   }

//   const jumlahBelumSelesai = todos.filter((t) => !t.selesai).length;

//   return (
//     <TodoContext.Provider
//       value={{
//         todos,
//         sedangMemuat,
//         error,
//         tambahTodo,
//         toggleTodo,
//         hapusTodo,
//         jumlahBelumSelesai,
//       }}
//     >
//       {children}
//     </TodoContext.Provider>
//   );
// }

// export function useTodos() {
//   const context = useContext(TodoContext);
//   if (!context) {
//     throw new Error("useTodos harus digunakan di dalam TodoProvider");
//   }
//   return context;
// }

"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Todo } from "@/types/todo";
import { bacaTodos, tambahTodoApi, patchTodoApi, editTodoApi, hapusTodoApi } from "@/lib/todo-api";

type TodoContextType = {
  todos: Todo[];
  sedangMemuat: boolean;
  error: string | null;
  tambahTodo: (teks: string, prioritas?: "normal" | "penting") => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  editTodo: (
    id: string,
    teks: string,
    selesai: boolean,
    prioritas?: "normal" | "penting",
  ) => Promise<void>;
  hapusTodo: (id: string) => Promise<void>;
  jumlahBelumSelesai: number;
};

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const owner = "nami";

  useEffect(() => {
    async function ambilData() {
      try {
        setSedangMemuat(true);
        const data = await bacaTodos(owner);
        setTodos(data);
        setError(null);
      } catch (err: any) {
        setError(err.message || "Terjadi kesalahan saat memuat data");
      } finally {
        setSedangMemuat(false);
      }
    }
    ambilData();
  }, []);

  async function tambahTodo(teks: string, prioritas: "normal" | "penting" = "normal") {
    try {
      const dataBaru = await tambahTodoApi(owner, teks, prioritas);
      setTodos((prev) => [dataBaru, ...prev]);
    } catch (err: any) {
      throw new Error(err.message);
    }
  }

  async function toggleTodo(id: string) {
    const todoTarget = todos.find((t) => t.id === id);
    if (!todoTarget) return;
    const statusBaru = !todoTarget.selesai;

    try {
      await patchTodoApi(id, statusBaru);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, selesai: statusBaru } : todo)),
      );
    } catch (err: any) {
      alert(err.message || "Gagal mengubah status centang");
    }
  }

  async function editTodo(
    id: string,
    teks: string,
    selesai: boolean,
    prioritas?: "normal" | "penting",
  ) {
    try {
      const updated = await editTodoApi(id, teks, selesai, prioritas);
      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
    } catch (err: any) {
      throw new Error(err.message);
    }
  }

  async function hapusTodo(id: string) {
    try {
      await hapusTodoApi(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err: any) {
      alert(err.message || "Gagal menghapus tugas");
    }
  }

  const jumlahBelumSelesai = todos.filter((t) => !t.selesai).length;

  return (
    <TodoContext.Provider
      value={{
        todos,
        sedangMemuat,
        error,
        tambahTodo,
        toggleTodo,
        editTodo,
        hapusTodo,
        jumlahBelumSelesai,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos harus digunakan di dalam TodoProvider");
  }
  return context;
}
