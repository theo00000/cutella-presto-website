import Image from "next/image";
import { Flame, Recycle, Sprout } from "lucide-react";

const highlights = [
  { icon: Sprout, label: "Singkong Lokal Jember" },
  { icon: Flame, label: "Teknologi Presto" },
  { icon: Recycle, label: "Zero Waste" },
];

export default function About() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div className="absolute left-0 top-10 h-48 w-48 rounded-full bg-[#FFF2D6] opacity-70 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute -right-10 bottom-0 hidden h-72 w-72 rounded-full bg-[#EDF5E2] opacity-60 blur-3xl sm:block" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* IMAGE */}

        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-110 overflow-hidden rounded-[36px] bg-[#FFF5E7] shadow-2xl sm:mx-0">
            <Image
              src="/owner-foto.jpeg"
              alt="Tentang Cutella"
              fill
              className="object-cover transition duration-500 hover:scale-105"
              sizes="(max-width: 1024px) 90vw, 440px"
            />
          </div>

          <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-bottom-8 sm:left-8 sm:rounded-3xl sm:px-8 sm:py-6">
            <p className="text-xs text-[#8B7562] sm:text-sm">Berdiri Sejak</p>

            <h3 className="mt-1 text-2xl font-bold text-[#D7A93C] sm:text-4xl">
              2015
            </h3>
          </div>
        </div>

        {/* CONTENT */}

        <div>
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
            Tentang Kami
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#3D2A18] jakarta sm:text-4xl lg:text-5xl">
            Menghadirkan Keripik Singkong Berkualitas Sejak 2015
          </h2>

          <p className="mt-8 leading-8 text-[#6F5A44] sm:leading-9">
            Cutella Presto merupakan UMKM asal Jember yang memproduksi keripik
            singkong menggunakan teknologi presto sehingga menghasilkan tekstur
            yang lebih renyah, gurih, dan tetap alami.
          </p>

          <p className="mt-6 leading-8 text-[#6F5A44] sm:leading-9">
            Kami menggunakan singkong pilihan dari petani lokal sebagai bentuk
            dukungan terhadap pertanian daerah sekaligus menjaga kualitas produk
            yang selalu segar. Ampas bekas cuci singkong diolah menjadi tepung
            singkong, dan kulit singkong dijual kembali agar tidak ada yang
            terbuang sia-sia.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 sm:gap-6">
            {highlights.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EDF5E2] text-[#55723E]">
                  <item.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>

                <span className="text-sm font-semibold text-[#3D2A18]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
