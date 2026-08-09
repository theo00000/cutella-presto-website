import { Leaf, Sprout, Flame, Sparkles, Cookie, Recycle } from "lucide-react";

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
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <h2 className="jakarta text-3xl font-bold leading-tight text-(--text) sm:text-4xl lg:text-5xl">
            Kualitas Terbaik dalam
            <br />
            Setiap Gigitan
          </h2>

          <p className="mt-6 leading-8 text-(--text-muted)">
            Cutella Presto menghadirkan keripik singkong berkualitas dengan
            bahan alami, proses produksi higienis, dan cita rasa yang selalu
            konsisten.
          </p>
        </div>

        {/* Cards */}

        <div className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8 lg:mt-20 lg:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-4xl bg-(--bg) p-6 shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-2 hover:bg-(--accent) hover:shadow-2xl hover:ring-transparent sm:p-8"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white shadow-sm transition duration-300 group-hover:rotate-6 group-hover:scale-105 sm:h-20 sm:w-20">
                <item.icon
                  className="h-7 w-7 text-[#55723E] sm:h-9 sm:w-9"
                  strokeWidth={1.75}
                />
              </div>

              <h3 className="mt-6 text-xl font-bold text-(--text) sm:mt-8 sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-(--text-muted) transition group-hover:text-(--text) sm:mt-5 sm:leading-8">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
