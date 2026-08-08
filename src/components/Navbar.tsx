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

// Ring has no radius of its own — it traces whatever `rounded-*` the element
// already declares, so give plain text (logo/links) an explicit `rounded-sm`
// and let shaped elements (pills, icon buttons) supply their own.
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-[0_8px_30px_-15px_rgba(61,42,24,0.25)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Logo */}

        <a
          href="#beranda"
          className={`group flex items-center gap-2.5 rounded-sm ${focusRing}`}
        >
          <Image
            src="/logo-cutella-presto-website.svg"
            alt="Cutella Presto"
            width={30}
            height={30}
            className="transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3"
          />

          <span className="jakarta text-lg font-bold text-(--text) transition-colors duration-300 ease-out group-hover:text-(--accent)">
            Cutella Presto
          </span>
        </a>

        {/* Desktop */}

        <nav className="hidden items-center gap-8 md:flex">
          {menu.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className={`group relative rounded-sm text-sm font-medium text-(--text-muted) transition-colors duration-300 ease-out hover:text-[#C88A19] ${focusRing}`}
            >
              {item.title}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#C88A19] transition-all duration-300 ease-out group-hover:w-full" />
            </a>
          ))}

          <a
            href="https://wa.me/6281325765400"
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full bg-(--accent) px-5 py-2.5 text-sm font-semibold text-(--text) transition-[transform,background-color] duration-200 ease-out hover:scale-105 hover:bg-[#D9A845] active:scale-95 ${focusRing}`}
          >
            Pesan Sekarang
          </a>
        </nav>

        {/* Mobile toggle */}

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-300 ease-out hover:bg-[#FFF4E5] md:hidden ${focusRing}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
            className="h-6 w-6 text-(--text)"
          >
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}

      <div
        className={`overflow-hidden bg-white transition-all duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="space-y-1 px-5 pb-5">
          {menu.map((item) => (
            <a
              key={item.title}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-(--text) transition-colors duration-300 ease-out hover:bg-[#FFF4E5] hover:text-[#C88A19] ${focusRing}`}
            >
              {item.title}
            </a>
          ))}

          <a
            href="https://wa.me/6281325765400"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-3 block rounded-full bg-(--accent) px-5 py-3 text-center font-semibold text-(--text) transition-[transform,background-color] duration-200 ease-out hover:bg-[#D9A845] active:scale-95 ${focusRing}`}
          >
            Pesan Sekarang
          </a>
        </div>
      </div>
    </header>
  );
}
