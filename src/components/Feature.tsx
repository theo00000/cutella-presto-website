import {
  Leaf,
  Sprout,
  Flame,
  Sparkles,
  Cookie,
  Star,
  Recycle,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Bahan Alami",
    description:
      "Diproduksi dari singkong pilihan tanpa bahan pengawet sehingga tetap sehat dan aman dikonsumsi.",
  },
  {
    icon: Sprout,
    title: "Singkong Lokal",
    description:
      "Menggunakan singkong berkualitas dari petani lokal Jember sebagai bentuk dukungan terhadap UMKM dan pertanian daerah.",
  },
  {
    icon: Flame,
    title: "Teknologi Presto",
    description:
      "Proses presto menghasilkan tekstur keripik yang lebih renyah, ringan, dan memiliki cita rasa khas.",
  },
  {
    icon: Sparkles,
    title: "8 Varian Rasa",
    description:
      "Tersedia berbagai pilihan rasa mulai dari Original hingga varian favorit lainnya untuk semua kalangan.",
  },
  {
    icon: Cookie,
    title: "Tekstur Tebal & Empuk",
    description:
      "Irisan singkong tebal dengan tekstur empuk di setiap gigitan, memberikan sensasi makan yang lebih memuaskan.",
  },
  {
    icon: Recycle,
    title: "Zero Waste",
    description:
      "Ampas bekas cuci singkong diolah menjadi tepung singkong, dan kulit singkong dijual kembali agar tidak ada yang terbuang sia-sia.",
  },
];

export default function Feature() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
            Mengapa Memilih Kami?
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight text-[#3D2A18] jakarta">
            Kualitas Terbaik dalam
            <br />
            Setiap Gigitan
          </h2>

          <p className="mt-6 leading-8 text-[#6F5A44]">
            Cutella Presto menghadirkan keripik singkong berkualitas dengan
            bahan alami, proses produksi higienis, dan cita rasa yang selalu
            konsisten.
          </p>
        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="
              group
              rounded-4xl
              bg-[#FFF8EC]
              p-8
              shadow-lg
              ring-1
              ring-black/5
              transition-all
              duration-300
              hover:-translate-y-2
              hover:bg-[#E4B75B]
              hover:shadow-2xl
              hover:ring-transparent
              "
            >
              <div
                className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
                bg-white
                shadow-sm
                transition
                duration-300
                group-hover:rotate-6
                group-hover:scale-105
                "
              >
                <item.icon
                  className="h-9 w-9 text-[#55723E]"
                  strokeWidth={1.75}
                />
              </div>

              <h3
                className="
                mt-8
                text-2xl
                font-bold
                text-[#3D2A18]
                "
              >
                {item.title}
              </h3>

              <p
                className="
                mt-5
                leading-8
                text-[#6F5A44]
                transition
                group-hover:text-[#3D2A18]
                "
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}

        <div className="mt-24 rounded-[40px] bg-linear-to-r from-[#3D2A18] to-[#5B3E29] p-10 text-white">
          <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-5xl font-bold text-[#E4B75B]">10+</h3>

              <p className="mt-3 text-white/80">Tahun Pengalaman</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#E4B75B]">8</h3>

              <p className="mt-3 text-white/80">Varian Rasa</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#E4B75B]">100%</h3>

              <p className="mt-3 text-white/80">Tanpa Pengawet</p>
            </div>

            <div>
              <h3 className="flex items-center justify-center gap-2 text-5xl font-bold text-[#E4B75B]">
                <Star className="h-9 w-9 fill-[#E4B75B]" strokeWidth={1.75} />
                4.9
              </h3>

              <p className="mt-3 text-white/80">Kepuasan Pelanggan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
