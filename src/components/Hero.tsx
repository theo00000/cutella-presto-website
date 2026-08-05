import Image from "next/image";

const wa =
  "https://wa.me/6281325765400?text=Saya%20ingin%20memesan%20Keripik%20Cutella%20Presto";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[var(--surface)] pt-20 pb-20 sm:pt-24 sm:pb-24"
    >
      {/* Background */}

      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#F8E3B7] blur-3xl opacity-70 sm:-left-32 sm:h-96 sm:w-96" />

      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#E4F0D5] blur-3xl opacity-60 sm:-right-32 sm:h-26 sm:w-26" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT */}

        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EDF5E2] px-4 py-2 text-sm font-semibold text-[#55723E]">
            <span className="h-2 w-2 rounded-full bg-[#6B8E4E]" />
            Sejak 2015 • UMKM Jember
          </span>

          <div className="max-w-2xl">
            <h1
              className="text-5xl font-bold leading-tight text-[#3D2A18] sm:text-6xl"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Keripik Singkong Presto
              <br />
              <span className="text-(--primary)">Renyah, Gurih, & Alami</span>
            </h1>

            <p className="mt-6 text-lg leading-9 text-(--text-muted)">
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
                className="rounded-3xl border border-(--border) bg-white/80 px-6 py-5 shadow-sm"
              >
                <h2 className="text-3xl font-bold text-(--primary)">
                  {item.value}
                </h2>
                <p className="mt-2 text-sm text-(--text-muted)">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}

        <div className="relative">
          <div className="absolute -top-8 -right-8 z-20 rounded-3xl bg-white p-5 shadow-xl">
            <p className="text-sm font-semibold text-[#3D2A18]">
              ⭐ Best Seller
            </p>

            <p className="mt-2 text-2xl font-bold text-[#D7A93C]">Original</p>
          </div>

          <div className="relative h-[600px] w-full overflow-hidden rounded-[40px] bg-[#FFF5E7] shadow-2xl">
            <Image
              src="/hero-product.png"
              alt="Cutella Presto Original"
              width={700}
              height={700}
              priority
              className="object-contain transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="absolute -bottom-8 left-6 rounded-3xl bg-white p-5 shadow-xl sm:left-8 sm:p-6">
            <p className="text-sm text-[#777]">Diproduksi Menggunakan</p>

            <h3 className="mt-1 font-bold text-[#3D2A18]">Teknologi Presto</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
