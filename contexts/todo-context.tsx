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
import {
  OWNER,
  bacaTodos,
  tambahTodoApi,
  patchTodoApi,
  editTodoApi,
  hapusTodoApi,
} from "@/lib/todo-api";

type TodoContextType = {
  todos: Todo[];
  sedangMemuat: boolean;
  error: string | null;
  tambahTodo: (teks: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  editTodo: (id: string, teks: string, selesai: boolean) => Promise<void>;
  hapusTodo: (id: string) => Promise<void>;
  jumlahBelumSelesai: number;
};

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [sedangMemuat, setSedangMemuat] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function ambilData() {
      try {
        setSedangMemuat(true);
        const data = await bacaTodos(OWNER);
        setTodos(data);
        setError(null);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Terjadi kesalahan saat memuat data";
        setError(message);
      } finally {
        setSedangMemuat(false);
      }
    }
    ambilData();
  }, []);

  async function tambahTodo(teks: string) {
    const dataBaru = await tambahTodoApi(teks, OWNER);
    setTodos((prev) => [dataBaru, ...prev]);
  }

  async function toggleTodo(id: string) {
    const todoTarget = todos.find((t) => t.id === id);
    if (!todoTarget) return;
    const statusBaru = !todoTarget.selesai;

    const updated = await patchTodoApi(id, statusBaru, OWNER);
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, selesai: updated.selesai ?? statusBaru } : todo,
      ),
    );
  }

  async function editTodo(id: string, teks: string, selesai: boolean) {
    const updated = await editTodoApi(id, teks, selesai, OWNER);
    setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
  }

  async function hapusTodo(id: string) {
    await hapusTodoApi(id, OWNER);
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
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
