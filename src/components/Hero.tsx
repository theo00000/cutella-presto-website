"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const wa =
  "https://wa.me/6281325765400?text=Saya%20ingin%20memesan%20Keripik%20Cutella%20Presto";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-[var(--surface)] py-16 sm:py-20 lg:py-24"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#F8E3B7] opacity-70 blur-3xl sm:-left-32 sm:h-96 sm:w-96" />

        <div className="absolute left-32 top-44 h-60 w-60 rounded-full bg-[#FFE8B3] opacity-60 blur-[120px]" />

        <div className="absolute left-1/3 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FFF0C8] opacity-40 blur-[160px]" />

        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#E4F0D5] opacity-60 blur-3xl sm:-right-32 sm:h-[420px] sm:w-[420px]" />

        <div className="absolute right-16 top-16 h-64 w-64 rounded-full bg-[#FFF5D6] opacity-50 blur-[140px]" />
      </div>
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #000 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/10 via-transparent to-[#FFF7EC]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EDF5E2] px-4 py-2 text-sm font-semibold text-[#55723E]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#6B8E4E]" />
            Sejak 2015 • UMKM Jember
          </span>

          <div className="max-w-2xl">
            <h1
              className="text-4xl font-bold leading-tight text-[#3D2A18] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Keripik Singkong Presto
              <br />
              <span className="text-(--primary)">Renyah, Gurih, & Alami</span>
            </h1>

            <p className="mt-6 text-base leading-8 text-(--text-muted) sm:text-lg sm:leading-9">
              Singkong pilihan Jember diolah dengan metode presto agar setiap
              gigitan tetap renyah, ringan, dan bebas bahan pengawet. Cocok
              untuk camilan harian dan oleh-oleh keluarga.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={wa}
              target="_blank"
              className="inline-flex min-w-45 items-center justify-center rounded-full bg-(--accent) px-8 py-4 text-center font-semibold text-(--text) shadow-xl transition hover:-translate-y-1 hover:bg-[#d8a746]"
            >
              Pesan Sekarang
            </a>

            <a
              href="#produk"
              className="inline-flex min-w-45 items-center justify-center rounded-full border border-[#D6C4AE] bg-white px-8 py-4 text-center font-semibold text-(--text) transition hover:border-(--accent)"
            >
              Lihat Produk
            </a>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[
              { value: "10+", label: "Tahun Pengalaman" },
              { value: "8", label: "Varian Rasa" },
              { value: "100%", label: "Tanpa Pengawet" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-(--border) bg-white/80 px-6 py-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <h2 className="text-3xl font-bold text-(--primary)">
                  {item.value}
                </h2>
                <p className="mt-2 text-sm text-(--text-muted)">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="absolute top-3 right-3 z-20 rounded-xl bg-white p-3 shadow-xl transition hover:-translate-y-1 sm:top-4 sm:right-4 sm:rounded-2xl sm:p-4">
            <p className="text-xs font-semibold text-[#3D2A18] sm:text-sm">
              ⭐ Best Seller
            </p>

            <p className="mt-1 text-lg font-bold text-[#D7A93C] sm:mt-2 sm:text-2xl">Original</p>
          </div>

          <div className="relative mx-auto aspect-2/3 w-full max-w-75 overflow-hidden rounded-[40px] bg-[#FFF5E7] shadow-2xl sm:max-w-95 lg:mx-0 lg:max-w-110">
            <Image
              src="/hero-product.png"
              alt="Cutella Presto Original"
              fill
              priority
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 440px"
            />
          </div>

          <div className="absolute -bottom-5 left-4 rounded-2xl bg-white p-4 shadow-xl transition hover:-translate-y-1 sm:-bottom-8 sm:left-8 sm:rounded-3xl sm:p-6">
            <p className="text-xs text-[#777] sm:text-sm">Diproduksi Menggunakan</p>

            <h3 className="mt-1 text-sm font-bold text-[#3D2A18] sm:text-base">Teknologi Presto</h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
