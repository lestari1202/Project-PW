"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuNavigasi = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Katalog" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-[#f6d3e3] bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#f6d3e3] to-[#f3baeb] text-lg shadow-xs">
            🌸
          </span>
          <span className="font-serif text-xl font-bold tracking-tight text-[#2b192e]">
            PastelMart
          </span>
        </Link>

        <ul className="flex items-center gap-1.5 rounded-full border border-[#f6d3e3] bg-[#faeef3]/70 p-1">
          {menuNavigasi.map((item) => {
            const aktif =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    aktif
                      ? "bg-[#9d3c72] text-white shadow-xs"
                      : "text-[#5f3d5e] hover:bg-white/80 hover:text-[#2b192e]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
