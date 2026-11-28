import { TodoProvider } from "@/contexts/todo-context";
import TodoForm from "./_components/todo-form";
import TodoList from "./_components/todo-list";

export default function TodoPage() {
  return (
    <TodoProvider>
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Aplikasi Todo Daffa</h1>
        <TodoForm />
        <TodoList />
      </main>
    </TodoProvider>
  );
}