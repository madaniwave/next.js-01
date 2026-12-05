export type Todo = {
  id: string;
  teks: string;
  selesai: boolean;
  prioritas?: "normal" | "penting";
};
