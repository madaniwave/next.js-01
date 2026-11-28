"use client";

import { useFavorit } from "@/contexts/favorit-context";

export default function TombolFavorit({ slug }: { slug: string }) {
  const { daftar, ubahFavorit } = useFavorit();
  const sudahDisimpan = daftar.includes(slug);

  return (
    <button
      onClick={() => ubahFavorit(slug)}
      className="rounded-lg border px-4 py-2 transition bg-white hover:bg-slate-100 text-slate-700 font-medium"
    >
      {sudahDisimpan ? "★ Tersimpan" : "☆ Simpan ke favorit"}
    </button>
  );
}
