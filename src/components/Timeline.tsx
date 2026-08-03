const timeline = [
  {
    year: "2015",
    title: "Awal Berdiri",
    desc: "Cutella Presto mulai memproduksi keripik singkong dengan skala rumahan menggunakan singkong pilihan dari petani lokal.",
  },
  {
    year: "2021",
    title: "Produksi Berkembang",
    desc: "Mulai memperluas pemasaran dan meningkatkan kualitas produksi dengan teknologi presto.",
  },
  {
    year: "2023",
    title: "Varian Bertambah",
    desc: "Menghadirkan berbagai pilihan rasa sesuai selera masyarakat.",
  },
  {
    year: "Sekarang",
    title: "Terus Berinovasi",
    desc: "Berkomitmen menjadi UMKM unggulan Jember dengan kualitas terbaik.",
  },
];

export default function Timeline() {
  return (
    <section id="perjalanan" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
            Perjalanan Kami
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[#3D2A18] sm:text-5xl">
            Dari UMKM Hingga Dipercaya Banyak Pelanggan
          </h2>
        </div>

        <div className="relative mx-auto mt-16 max-w-4xl px-2 sm:px-0">
          <div className="hidden sm:block absolute left-5 top-0 h-full w-1 rounded bg-[#E4B75B]" />

          <div className="space-y-10">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="relative flex flex-col gap-6 sm:flex-row"
              >
                <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#E4B75B] font-bold text-[#3D2A18] shadow-lg">
                  •
                </div>

                <div className="flex-1 rounded-4xl bg-[#FFF8EC] p-6 shadow-lg transition hover:-translate-y-2 sm:p-8">
                  <span className="font-bold text-(--primary)">
                    {item.year}
                  </span>

                  <h3 className="mt-2 text-2xl font-bold text-[#3D2A18]">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-8 text-(--text-muted)">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
