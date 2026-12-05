// export const API_URL = "https://nextjs-track-api.vercel.app";

// export async function bacaTodos(owner: string) {
//   const res = await fetch(`${API_URL}/api/todos?owner=${owner}`);
//   if (!res.ok) {
//     throw new Error("Gagal memuat daftar tugas dari server");
//   }
//   const data = await res.json();
//   return data;
// }

// export const API_URL = "https://nextjs-track-api.vercel.app";

// export async function bacaTodos(owner: string) {
//   const res = await fetch(`${API_URL}/api/todos?owner=${owner}`);
//   if (!res.ok) {
//     throw new Error("Gagal memuat daftar tugas dari server");
//   }
//   const json = await res.json();

//   // Memastikan data yang dikembalikan benar-benar berupa array
//   if (Array.isArray(json)) {
//     return json;
//   }
//   return json.todos || json.data || [];
// }

export const API_URL = "https://nextjs-track-api.vercel.app";

export async function bacaTodos(owner: string) {
  const res = await fetch(`${API_URL}/api/todos?owner=${owner}`);
  if (!res.ok) {
    throw new Error("Gagal memuat daftar tugas dari server");
  }
  const json = await res.json();
  return Array.isArray(json) ? json : json.todos || json.data || [];
}

export async function tambahTodoApi(
  owner: string,
  teks: string,
  prioritas: "normal" | "penting" = "normal",
) {
  const res = await fetch(`${API_URL}/api/todos?owner=${owner}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ teks, prioritas }),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || "Gagal menambahkan tugas");
  }
  return res.json();
}

export async function editTodoApi(
  id: string,
  teks: string,
  selesai: boolean,
  prioritas?: "normal" | "penting",
) {
  const res = await fetch(`${API_URL}/api/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ teks, selesai, prioritas }),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || "Gagal mengedit tugas");
  }
  return res.json();
}

export async function patchTodoApi(id: string, selesai: boolean) {
  const res = await fetch(`${API_URL}/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ selesai }),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || "Gagal mengubah status tugas");
  }
  return res.json();
}

export async function hapusTodoApi(id: string) {
  const res = await fetch(`${API_URL}/api/todos/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || "Gagal menghapus tugas");
  }
  return true;
}
