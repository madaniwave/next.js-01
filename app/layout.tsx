// import type { Metadata } from "next";
// import Link from "next/link";
// import "./globals.css";

// export const metadata: Metadata = {
//   title: "Website Daffa",
//   description: "Project Tugas Next.js",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="id">
//       <body>
//         {/* Menu Navigasi Bersama */}
//         <nav className="flex gap-4 border-b p-4 bg-slate-100">
//           <Link href="/" className="font-semibold text-blue-600 hover:underline">
//             Beranda
//           </Link>
//           <Link href="/tentang" className="font-semibold text-blue-600 hover:underline">
//             Tentang
//           </Link>
//           <Link href="/kontak" className="font-semibold text-blue-600 hover:underline">
//             Kontak
//           </Link>
//         </nav>

//         {children}
//       </body>
//     </html>
//   );
// }

// import type { Metadata } from "next";
// import Menu from "../components/menu";
// import "./globals.css";

// export const metadata: Metadata = {
//   title: "Website Daffa - Next.js",
//   description: "Project Tugas Next.js",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="id">
//       <body>
//         {/* Menu Navigasi Komponen Client */}
//         <Menu />
//         {children}
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import "./globals.css";
import Menu from "@/components/menu";
import { FavoritProvider } from "@/contexts/favorit-context";

export const metadata: Metadata = {
  title: "Website Daffa - Next.js",
  description: "Project Tugas Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <FavoritProvider>
          <Menu />
          {children}
        </FavoritProvider>
      </body>
    </html>
  );
}
