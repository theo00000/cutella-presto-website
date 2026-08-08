import Image from "next/image";

const wa =
  "https://wa.me/6281325765400?text=Saya%20ingin%20memesan%20Keripik%20Cutella%20Presto";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-(--surface) pt-20 pb-20 sm:pt-24 sm:pb-24"
    >
      {/* Background */}

      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#E4F0D5] blur-3xl opacity-60 sm:-right-32 sm:h-96 sm:w-96" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT */}

        <div className="space-y-8">
          <div className="max-w-2xl">
            <h1 className="jakarta text-5xl font-bold leading-tight text-(--text) sm:text-6xl">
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
              rel="noopener noreferrer"
              className="inline-flex min-w-45 items-center justify-center rounded-full bg-(--accent) px-8 py-4 text-center font-semibold text-(--text) shadow-xl transition hover:-translate-y-1 hover:bg-(--primary) active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2"
            >
              Pesan Sekarang
            </a>

            <a
              href="#produk"
              className="inline-flex min-w-45 items-center justify-center rounded-full border border-(--border) bg-white px-8 py-4 text-center font-semibold text-(--text) transition hover:border-(--accent) hover:text-(--primary) active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2"
            >
              Lihat Produk
            </a>
          </div>
        </div>

        {/* RIGHT */}

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -top-2 -right-2 rounded-2xl bg-white p-3 shadow-xl sm:-top-8 sm:-right-8 sm:rounded-3xl sm:p-5 z-20">
            <p className="text-xs font-semibold text-(--text) sm:text-sm">
              ⭐ Best Seller
            </p>

            <p className="mt-1 text-lg font-bold text-(--primary) sm:mt-2 sm:text-2xl">
              Original
            </p>
          </div>

          <div className="aspect-2/3 w-full overflow-hidden rounded-[40px] bg-(--surface) shadow-2xl">
            <Image
              src="/hero-product.png"
              alt="Kemasan Cutella Presto Original"
              width={1024}
              height={1536}
              priority
              sizes="(min-width: 768px) 448px, 100vw"
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-4 left-4 rounded-2xl bg-white p-3 shadow-xl sm:-bottom-8 sm:left-8 sm:rounded-3xl sm:p-6">
            <p className="text-xs text-(--text-muted) sm:text-sm">
              Diproduksi Menggunakan
            </p>

            <p className="mt-1 text-sm font-bold text-(--text) sm:text-base">
              Teknologi Presto
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
