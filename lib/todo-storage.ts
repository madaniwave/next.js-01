import type { Todo } from "@/types/todo";

const KUNCI_STORAGE = "AplikasiTodoDaffa";

export function muatTodo(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(KUNCI_STORAGE);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Gagal memuat todo dari localStorage", error);
    return [];
  }
}

export function simpanTodo(todos: Todo[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KUNCI_STORAGE, JSON.stringify(todos));
  } catch (error) {
    console.error("Gagal menyimpan todo ke localStorage", error);
  }
}