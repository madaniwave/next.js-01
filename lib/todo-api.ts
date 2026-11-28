// export const API_URL = "https://nextjs-track-api.vercel.app";

// export async function bacaTodos(owner: string) {
//   const res = await fetch(`${API_URL}/api/todos?owner=${owner}`);
//   if (!res.ok) {
//     throw new Error("Gagal memuat daftar tugas dari server");
//   }
//   const data = await res.json();
//   return data;
// }

export const API_URL = "https://nextjs-track-api.vercel.app";

export async function bacaTodos(owner: string) {
  const res = await fetch(`${API_URL}/api/todos?owner=${owner}`);
  if (!res.ok) {
    throw new Error("Gagal memuat daftar tugas dari server");
  }
  const json = await res.json();
  
  // Memastikan data yang dikembalikan benar-benar berupa array
  if (Array.isArray(json)) {
    return json;
  }
  return json.todos || json.data || [];
}