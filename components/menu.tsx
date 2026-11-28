"use client";

import Link from "next/link";
import { useFavorit } from "@/contexts/favorit-context";

export default function Menu() {
  const { daftar } = useFavorit();

  return (
    <nav className="bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between">
      <div className="flex gap-6 font-medium text-slate-700">
        <Link href="/" className="hover:text-blue-600 transition">
          Beranda
        </Link>
        <Link href="/blog" className="hover:text-blue-600 transition">
          Blog
        </Link>
        <Link href="/tentang" className="hover:text-blue-600 transition">
          Tentang
        </Link>
        <Link href="/kontak" className="hover:text-blue-600 transition">
          Kontak
        </Link>
      </div>

      {/* Menampilkan Jumlah Favorit secara Real-time */}
      <div className="rounded-full bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-800">
        ★ Favorit: {daftar.length}
      </div>
    </nav>
  );
}
