"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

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
      setOpen((prev) => (prev ? false : prev));
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-lg shadow-black/5 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-4">
        {/* Logo */}

        <a href="#beranda" className="group flex items-center gap-3">
          <Image
            src="/logo-cutella-presto-website.png"
            alt="Cutella"
            width={56}
            height={56}
            className="transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
          />

          <div>
            <h1 className="font-bold text-lg leading-tight text-[#3D2A18]">Cutella Presto</h1>

            <p className="text-xs text-[#7C6956]">Keripik Singkong Premium</p>
          </div>
        </a>

        {/* Desktop */}

        <nav className="hidden items-center gap-8 md:flex">
          {menu.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group relative text-sm font-medium text-[#5D4A37] transition hover:text-[#C88A19]"
            >
              {item.title}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-[#C88A19] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          <a
            href="https://wa.me/6281325765400"
            target="_blank"
            className="rounded-full bg-[#E4B75B] px-6 py-3 font-semibold text-[#3D2A18] shadow-md shadow-[#E4B75B]/40 transition hover:-translate-y-0.5 hover:scale-105 hover:bg-[#D9A845] hover:shadow-lg"
          >
            Pesan Sekarang
          </a>
        </nav>

        {/* Mobile */}

        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-[#E4B75B]/40 bg-white/60 transition md:hidden"
        >
          <span
            className={`h-0.5 w-5 rounded-full bg-[#3D2A18] transition-all duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-[#3D2A18] transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-[#3D2A18] transition-all duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden bg-white/95 shadow-lg backdrop-blur-xl md:hidden"
          >
            <div className="space-y-2 p-5">
              {menu.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl p-3 font-medium text-[#5D4A37] transition hover:bg-[#FFF4E5] hover:text-[#C88A19]"
                >
                  {item.title}
                </a>
              ))}

              <a
                href="https://wa.me/6281325765400"
                target="_blank"
                className="mt-4 block rounded-full bg-[#E4B75B] px-5 py-3 text-center font-semibold text-[#3D2A18] shadow-md shadow-[#E4B75B]/40"
              >
                Pesan Sekarang
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
