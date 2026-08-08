"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const menu = [
  { title: "Beranda", href: "#beranda" },
  { title: "Tentang", href: "#tentang" },
  { title: "Produk", href: "#produk" },
  { title: "Perjalanan", href: "#perjalanan" },
  { title: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-xl shadow-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-4">
        {/* Logo */}

        <a href="#beranda" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4B75B] shadow-lg">
            <Image
              src="/logo-cutella-presto-website.svg"
              alt="Cutella"
              width={28}
              height={28}
            />
          </div>

          <div>
            <h1 className="font-bold text-lg text-[#3D2A18]">Cutella Presto</h1>

            <p className="text-xs text-[#7C6956]">Keripik Singkong Premium</p>
          </div>
        </a>

        {/* Desktop */}

        <nav className="hidden items-center gap-8 md:flex">
          {menu.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="text-sm font-medium text-[#5D4A37] transition hover:text-[#C88A19]"
            >
              {item.title}
            </a>
          ))}

          <a
            href="https://wa.me/6281325765400"
            target="_blank"
            className="rounded-full bg-[#E4B75B] px-6 py-3 font-semibold text-[#3D2A18] transition hover:scale-105 hover:bg-[#D9A845]"
          >
            Pesan Sekarang
          </a>
        </nav>

        {/* Mobile */}

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border md:hidden"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}

      <div
        className={`overflow-hidden bg-white transition-all duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="space-y-3 p-5">
          {menu.map((item) => (
            <a
              key={item.title}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl p-3 hover:bg-[#FFF4E5]"
            >
              {item.title}
            </a>
          ))}

          <a
            href="https://wa.me/6281325765400"
            target="_blank"
            className="mt-4 block rounded-full bg-[#E4B75B] px-5 py-3 text-center font-semibold"
          >
            Pesan Sekarang
          </a>
        </div>
      </div>
    </header>
  );
}
