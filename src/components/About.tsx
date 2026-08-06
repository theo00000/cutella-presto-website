import Image from "next/image";

export default function About() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div className="absolute left-0 top-10 h-48 w-48 rounded-full bg-[#FFF2D6] opacity-70 blur-3xl sm:h-72 sm:w-72" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* IMAGE */}

        <div className="relative">
          <div className="relative aspect-square w-full max-w-110 overflow-hidden rounded-[36px] bg-[#FFF5E7] shadow-2xl sm:mx-0 mx-auto">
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
            yang selalu segar.
          </p>

          {/* FEATURES */}

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
              <h4 className="text-lg font-bold text-[#3D2A18] sm:text-xl">
                🌿 Bahan Alami
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Tanpa bahan pengawet dan dibuat dari singkong pilihan.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
              <h4 className="text-lg font-bold text-[#3D2A18] sm:text-xl">
                🥔 Singkong Lokal
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Mendukung petani lokal Jember sebagai bahan baku utama.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
              <h4 className="text-lg font-bold text-[#3D2A18] sm:text-xl">
                ⭐ Teknologi Presto
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Lebih renyah, lebih ringan, dan cita rasa tetap terjaga.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
              <h4 className="text-lg font-bold text-[#3D2A18] sm:text-xl">
                ❤️ UMKM Jember
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Diproduksi secara lokal dengan standar kualitas terbaik.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:col-span-2 sm:p-6">
              <h4 className="text-lg font-bold text-[#3D2A18] sm:text-xl">
                ♻️ Zero Waste
              </h4>

              <p className="mt-3 text-[#7C6956] leading-7">
                Ampas bekas cuci singkong diolah menjadi tepung singkong, dan
                kulit singkong dijual kembali agar tidak ada yang terbuang
                sia-sia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
