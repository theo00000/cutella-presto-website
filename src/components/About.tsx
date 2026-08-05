import Image from "next/image";

export default function About() {
  return (
    <section id="tentang" className="relative overflow-hidden py-24">
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-[#FFF2D6] blur-3xl opacity-70" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* IMAGE */}

        <div className="relative">
          <div className="overflow-hidden rounded-[36px] bg-[#FFF5E7] shadow-2xl">
            <Image
              src="/logo_cutella.jpeg"
              alt="Tentang Cutella"
              width={700}
              height={700}
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-8 left-6 rounded-3xl bg-white px-8 py-6 shadow-xl">
            <p className="text-sm text-[#8B7562]">Berdiri Sejak</p>

            <h3 className="mt-1 text-4xl font-bold text-[#D7A93C]">2015</h3>
          </div>
        </div>

        {/* CONTENT */}

        <div>
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
            Tentang Kami
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight text-[#3D2A18] jakarta-font">
            Menghadirkan Keripik Singkong Berkualitas Sejak 2015
          </h2>

          <p className="mt-8 leading-9 text-[#6F5A44]">
            Cutella Presto merupakan UMKM asal Jember yang memproduksi keripik
            singkong menggunakan teknologi presto sehingga menghasilkan tekstur
            yang lebih renyah, gurih, dan tetap alami.
          </p>

          <p className="mt-6 leading-9 text-[#6F5A44]">
            Kami menggunakan singkong pilihan dari petani lokal sebagai bentuk
            dukungan terhadap pertanian daerah sekaligus menjaga kualitas produk
            yang selalu segar.
          </p>

          {/* FEATURES */}

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h4 className="text-xl font-bold text-[#3D2A18]">
                🌿 Bahan Alami
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Tanpa bahan pengawet dan dibuat dari singkong pilihan.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h4 className="text-xl font-bold text-[#3D2A18]">
                🥔 Singkong Lokal
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Mendukung petani lokal Jember sebagai bahan baku utama.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h4 className="text-xl font-bold text-[#3D2A18]">
                ⭐ Teknologi Presto
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Lebih renyah, lebih ringan, dan cita rasa tetap terjaga.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h4 className="text-xl font-bold text-[#3D2A18]">
                ❤️ UMKM Jember
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Diproduksi secara lokal dengan standar kualitas terbaik.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
