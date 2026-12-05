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
export const OWNER = "daffa-madani";

export async function bacaTodos(owner: string = OWNER) {
  const res = await fetch(`${API_URL}/api/todos?owner=${owner}`);
  if (!res.ok) {
    throw new Error("Gagal memuat daftar tugas dari server");
  }
  const json = await res.json();
  return Array.isArray(json) ? json : json.todos || json.data || [];
}

export async function tambahTodoApi(teks: string, owner: string = OWNER) {
  const res = await fetch(`${API_URL}/api/todos?owner=${owner}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ teks }),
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
  owner: string = OWNER,
) {
  const res = await fetch(`${API_URL}/api/todos/${id}?owner=${owner}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ teks, selesai }),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || "Gagal mengedit tugas");
  }
  return res.json();
}

export async function patchTodoApi(id: string, selesai: boolean, owner: string = OWNER) {
  const res = await fetch(`${API_URL}/api/todos/${id}?owner=${owner}`, {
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

export async function hapusTodoApi(id: string, owner: string = OWNER) {
  const res = await fetch(`${API_URL}/api/todos/${id}?owner=${owner}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || "Gagal menghapus tugas");
  }
  return true;
}
