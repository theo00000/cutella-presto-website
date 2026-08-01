"use client";

import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const products = [
  {
    name: "Ori",
    description:
      "Kriuk original dengan rasa singkong alami, gurih ringan, cocok untuk semua suasana.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
  },
  {
    name: "Manis",
    description:
      "Sentuhan gula karamel tipis membuat keripik rasa manis lembut tanpa kehilangan kerenyahan.",
    price250: "Rp14.000",
    price500: "Rp26.000",
  },
  {
    name: "Balado",
    description:
      "Perpaduan pedas manis dengan aroma cabe segar yang mengundang selera di setiap gigit.",
    price250: "Rp14.000",
    price500: "Rp26.000",
  },
  {
    name: "Keju",
    description:
      "Taburan keju gurih memberi sensasi creamy yang memuaskan pada setiap helai keripik.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
  },
  {
    name: "Sapi Panggang",
    description:
      "Rasa daging panggang yang kaya bumbu dan aroma smokey hangat di setiap sajian.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
  },
  {
    name: "Jagung Bakar",
    description:
      "Aroma jagung bakar berpadu dengan bumbu gurih, menghadirkan rasa camilan warung yang otentik.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
  },
  {
    name: "Jagung Manis",
    description:
      "Rasa jagung manis alami menyatu sempurna dengan kerenyahan singkong presto.",
    price250: "Rp14.000",
    price500: "Rp26.000",
  },
  {
    name: "Coklat",
    description:
      "Coklat manis krim yang bersahaja jadi pelengkap hangat untuk khazanah camilan singkong.",
    price250: "Rp16.000",
    price500: null,
  },
];

const waLink = "https://wa.me/6281325765400?text=";

function createWhatsAppText(product: string) {
  return `${waLink}${encodeURIComponent(`Saya ingin memesan Keripik ${product} Cutella Presto`)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -100px 0px", threshold: 0.15 },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`${plusJakartaSans.variable} ${inter.variable} font-sans bg-[radial-gradient(circle_at_top_left,_rgba(228,183,91,0.18),_transparent_22%),linear-gradient(180deg,#fff7ed_0%,#f8eee2_100%)] text-[#3d2a18]`}
    >
      <header className="sticky top-0 z-50 border-b border-[#7a533122] bg-[#fff7edde] backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <a
            href="#beranda"
            className="inline-flex items-center gap-3 text-[1.05rem] font-bold tracking-tight text-[#3d2a18]"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[#e4b75b] text-sm text-[#4b3220]">
              C
            </span>
            Cutella Presto
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#6f5a44] md:flex">
            <a
              href="#beranda"
              className="transition hover:text-[#4b3220] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
            >
              Beranda
            </a>
            <a
              href="#tentang"
              className="transition hover:text-[#4b3220] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
            >
              Tentang
            </a>
            <a
              href="#produk"
              className="transition hover:text-[#4b3220] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
            >
              Produk
            </a>
            <a
              href="#perjalanan"
              className="transition hover:text-[#4b3220] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
            >
              Perjalanan
            </a>
            <a
              href="#kontak"
              className="transition hover:text-[#4b3220] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
            >
              Kontak
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`${waLink}${encodeURIComponent("Saya ingin memesan Keripik Singkong Cutella")}`}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-[#e4b75b] px-5 py-3 text-sm font-semibold text-[#4b3220] shadow-lg shadow-[#7a53312c] transition hover:bg-[#d3a54b] md:inline-flex"
            >
              Pesan via WhatsApp
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7a533133] bg-white text-[#4b3220] shadow-sm md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">Toggle menu</span>
              <svg width="24" height="24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="#4b3220"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div
            id="mobile-menu"
            className="border-t border-[#7a533122] bg-[#fffdf8] px-4 py-4 md:hidden"
          >
            <div className="space-y-3 text-sm font-medium text-[#4b3220]">
              <a
                href="#beranda"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-3 py-3 transition hover:bg-[#f7e7ce] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
              >
                Beranda
              </a>
              <a
                href="#tentang"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-3 py-3 transition hover:bg-[#f7e7ce] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
              >
                Tentang
              </a>
              <a
                href="#produk"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-3 py-3 transition hover:bg-[#f7e7ce] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
              >
                Produk
              </a>
              <a
                href="#perjalanan"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-3 py-3 transition hover:bg-[#f7e7ce] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
              >
                Perjalanan
              </a>
              <a
                href="#kontak"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-3 py-3 transition hover:bg-[#f7e7ce] focus-visible:outline-offset-4 focus-visible:outline focus-visible:outline-[#68804a]/60"
              >
                Kontak
              </a>
              <a
                href={`${waLink}${encodeURIComponent("Saya ingin memesan Keripik Singkong Cutella")}`}
                target="_blank"
                rel="noreferrer"
                className="block rounded-full bg-[#e4b75b] px-4 py-3 text-center font-semibold text-[#4b3220]"
              >
                Pesan via WhatsApp
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <section
          id="beranda"
          className="grid gap-10 py-12 md:grid-cols-[1.05fr_0.95fr] md:items-center"
        >
          <div className="space-y-7 reveal">
            <div className="inline-flex items-center gap-3 rounded-full bg-[#eaf0db] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#4b5c35]">
              <span className="h-2 w-2 rounded-full bg-[#e4b75b]"></span>
              Keripik singkong presto asli Jember
            </div>
            <div className="space-y-5">
              <h1 className="font-[var(--font-jakarta)] text-4xl font-bold leading-tight text-[#3d2a18] sm:text-5xl">
                Keripik singkong renyah dengan rasa yang melekat di lidah.
              </h1>
              <p className="max-w-xl text-base leading-8 text-[#6f5a44]">
                Cutella Presto mengolah singkong lokal Jember dengan metode
                presto agar setiap gigitannya tetap renyah, ringan, dan bebas
                bahan pengawet. Pilihan camilan andalan untuk keluarga,
                reseller, dan oleh-oleh.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`${waLink}${encodeURIComponent("Saya ingin memesan Keripik Singkong Cutella")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#e4b75b] px-6 py-4 text-sm font-semibold text-[#4b3220] shadow-lg shadow-[#7a53312c] transition hover:bg-[#d3a54b]"
              >
                Pesan via WhatsApp
              </a>
              <a
                href="#produk"
                className="inline-flex items-center justify-center rounded-full border border-[#7a533133] bg-white px-6 py-4 text-sm font-semibold text-[#4b3220] transition hover:border-[#7a5331]"
              >
                Lihat Produk
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <span className="rounded-3xl bg-white/80 px-4 py-3 text-sm text-[#6f5a44] shadow-sm">
                Sejak 2015
              </span>
              <span className="rounded-3xl bg-white/80 px-4 py-3 text-sm text-[#6f5a44] shadow-sm">
                Singkong petani lokal Jember
              </span>
              <span className="rounded-3xl bg-white/80 px-4 py-3 text-sm text-[#6f5a44] shadow-sm">
                Tanpa pengawet
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#fff4e5] p-8 shadow-[0_28px_80px_rgba(122,83,49,0.1)] reveal">
            <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top_left,_rgba(228,183,91,0.25),_transparent_40%)]"></div>
            <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-[#e4b75b]/20"></div>
            <div className="relative z-10 flex h-full flex-col justify-end gap-6 rounded-[2rem] border border-[#7a533133] bg-white/90 p-8">
              <div className="grid gap-4 rounded-[1.75rem] bg-[#f7e1b8] p-6 shadow-sm">
                <h2 className="font-[var(--font-jakarta)] text-2xl font-bold text-[#4b3220]">
                  Potongan harum, renyah, dan tampak alami.
                </h2>
                <p className="text-sm leading-7 text-[#6f5a44]">
                  Gambar produk placeholder. GANTI: foto varian hero/keripik
                  singkong.
                </p>
              </div>
              <ul className="grid gap-3 text-sm text-[#5f4a35]">
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#68804a]"></span>
                  Tekstur presto yang ringan
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#68804a]"></span>
                  Rasa otentik khas camilan Jember
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#68804a]"></span>
                  Packing sederhana, tetap premium
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="kenapa" className="space-y-7 py-12 reveal">
          <div className="max-w-3xl">
            <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
              Kenapa Cutella Presto
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#6f5a44]">
              Pilih camilan yang terasa jujur: dari singkong lokal, diolah
              hati-hati, dan dikemas agar tetap renyah sampai tangan pembeli.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Teknologi presto",
                text: "Pengolahan presto membuat keripik lebih renyah dan ringan tanpa tambahan pengawet.",
                icon: "🔥",
              },
              {
                title: "Tanpa bahan pengawet",
                text: "Semua varian dibuat dari bahan alami, menjaga rasa asli singkong dan umur simpan sederhana.",
                icon: "🍃",
              },
              {
                title: "Singkong petani lokal",
                text: "Dipilih dari petani Jember agar cita rasa tetap segar dan mendukung ekonomi lokal.",
                icon: "🌿",
              },
              {
                title: "8 varian rasa",
                text: "Dari original hingga coklat, kami punya pilihan untuk keluarga, reseller, dan oleh-oleh.",
                icon: "🥔",
              },
            ].map((feature) => (
              <article
                key={feature.title}
                className="rounded-[2rem] border border-[#7a533133] bg-white p-6 shadow-[0_18px_40px_rgba(122,83,49,0.08)]"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#ecf2d8] text-xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#3d2a18]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#6f5a44]">
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="tentang" className="space-y-7 py-12 reveal">
          <div className="max-w-3xl">
            <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
              Tentang Kami
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2.25rem] border border-[#7a533133] bg-white p-8 shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
              <p className="text-base leading-8 text-[#6f5a44]">
                Cutella Presto adalah UMKM yang bergerak di bidang produksi
                keripik singkong presto sejak tahun 2015. Cutella Presto
                menggunakan singkong yang dihasilkan oleh petani lokal. Dengan
                teknologi presto, produk kami memiliki tekstur lebih renyah,
                lezat, dan sehat, karena dibuat dari bahan alami tanpa pengawet.
                Kami berkomitmen menjaga kualitas produk sekaligus memberikan
                kepuasan terbaik bagi pelanggan, serta terus berinovasi dalam
                menciptakan cita rasa baru.
              </p>
              <ul className="mt-8 space-y-4 text-[#4b3220]">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#e4b75b]"></span>
                  Produksi lokal Jember dengan kontrol kualitas setiap batch.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#e4b75b]"></span>
                  Proses yang terus disempurnakan sejak 2015.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#e4b75b]"></span>
                  Fokus pada kesegaran bahan dan rasa otentik.
                </li>
              </ul>
            </div>
            <div className="rounded-[2.25rem] border border-[#7a533133] bg-[#fff4e5] p-8 shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
              <h3 className="text-2xl font-semibold text-[#3d2a18]">
                Nilai yang kami pegang
              </h3>
              <p className="mt-4 text-base leading-8 text-[#6f5a44]">
                Kami menjadikan ketulusan proses serta kualitas rasa sebagai
                dasar agar Cutella Presto selalu dapat diandalkan untuk camilan
                sehari-hari dan hadiah khas Jember.
              </p>
            </div>
          </div>
        </section>

        <section id="visi" className="space-y-7 py-12 reveal">
          <div className="max-w-3xl">
            <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
              Visi &amp; Misi
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <article className="rounded-[2.25rem] border border-[#7a533133] bg-white p-8 shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
              <h3 className="text-2xl font-semibold text-[#3d2a18]">Visi</h3>
              <p className="mt-4 text-base leading-8 text-[#6f5a44]">
                Menjadi pelopor keripik singkong presto berkualitas yang dikenal
                luas dan disukai oleh masyarakat Indonesia.
              </p>
            </article>
            <article className="rounded-[2.25rem] border border-[#7a533133] bg-[#f7e1b8] p-8 shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
              <h3 className="text-2xl font-semibold text-[#3d2a18]">Misi</h3>
              <ul className="mt-6 space-y-4 text-[#4b3220]">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#68804a]"></span>
                  Menghasilkan keripik singkong presto dengan rasa otentik dan
                  kualitas terbaik.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#68804a]"></span>
                  Menjalankan proses produksi yang higienis dan ramah
                  lingkungan.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#68804a]"></span>
                  Memberdayakan masyarakat lokal melalui penciptaan lapangan
                  kerja.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#68804a]"></span>
                  Mengembangkan inovasi produk sesuai kebutuhan pelanggan.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section id="produk" className="space-y-7 py-12 reveal">
          <div className="max-w-3xl">
            <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
              Katalog Produk
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#6f5a44]">
              Keripik singkong Cutella tersedia dalam delapan varian rasa,
              dipilih untuk keluarga, reseller, dan oleh-oleh khas Jember.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.name}
                className="group rounded-[2rem] border border-[#7a533133] bg-white p-6 shadow-[0_20px_50px_rgba(122,83,49,0.08)] transition hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[#3d2a18]">
                      {product.name}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#6f5a44]">
                      {product.description}
                    </p>
                  </div>
                  {product.bestSeller ? (
                    <span className="rounded-full bg-[#ffe8b5] px-3 py-1 text-xs font-semibold text-[#7a5331]">
                      Best Seller
                    </span>
                  ) : null}
                </div>
                <div className="mt-6 space-y-2 text-sm text-[#4b3220]">
                  <div className="flex items-center justify-between rounded-3xl bg-[#f7e1b8] px-4 py-3">
                    <span>250 gr</span>
                    <span>{product.price250}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-3xl bg-[#f7e1b8] px-4 py-3">
                    <span>500 gr</span>
                    <span>{product.price500 ?? "Tidak tersedia"}</span>
                  </div>
                </div>
                <a
                  href={createWhatsAppText(product.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#e4b75b] px-5 py-3 text-sm font-semibold text-[#4b3220] transition hover:bg-[#d3a54b]"
                >
                  Pesan via WhatsApp
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="harga" className="space-y-7 py-12 reveal">
          <div className="max-w-3xl">
            <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
              Ukuran &amp; Harga
            </h2>
          </div>
          <div className="overflow-x-auto rounded-[2rem] border border-[#7a533133] bg-white p-6 shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
            <table className="min-w-[480px] w-full text-left text-sm text-[#4b3220]">
              <thead>
                <tr>
                  <th className="border-b border-[#7a533133] pb-3 font-semibold">
                    Ukuran
                  </th>
                  <th className="border-b border-[#7a533133] pb-3 font-semibold">
                    Harga
                  </th>
                  <th className="border-b border-[#7a533133] pb-3 font-semibold">
                    Catatan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#7a533133]/40">
                <tr>
                  <td className="py-4">250 gr</td>
                  <td className="py-4">Rp14.000</td>
                  <td className="py-4">Semua varian kecuali Coklat</td>
                </tr>
                <tr>
                  <td className="py-4">250 gr (Coklat)</td>
                  <td className="py-4">Rp16.000</td>
                  <td className="py-4">
                    Varian eksklusif, hanya ukuran 250 gr
                  </td>
                </tr>
                <tr>
                  <td className="py-4">500 gr</td>
                  <td className="py-4">Rp26.000</td>
                  <td className="py-4">Semua varian kecuali Coklat</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-5 text-sm leading-7 text-[#6f5a44]">
              Catatan: Varian Coklat hanya tersedia dalam ukuran 250 gr untuk
              menjaga kesegaran rasa.
            </p>
          </div>
        </section>

        <section id="perjalanan" className="space-y-7 py-12 reveal">
          <div className="max-w-3xl">
            <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
              Perjalanan Kami
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                year: "2015",
                title: "Awal mula",
                description:
                  "Cutella Presto dimulai dengan semangat menghadirkan keripik singkong berkualitas. Proses produksi masih dilakukan di tempat sewaan.",
              },
              {
                year: "2021",
                title: "Bangkit kembali",
                description:
                  "Usaha dimulai lagi dengan metode pengolahan yang lebih baik, sehingga proses produksi lebih konsisten dan kualitas produk tetap terjaga.",
              },
              {
                year: "Sekarang",
                title: "Lebih banyak pilihan",
                description:
                  "Berkat kerja keras dan dukungan pelanggan, Cutella Presto terus berinovasi hingga menghadirkan lebih banyak pilihan rasa.",
              },
            ].map((item) => (
              <article
                key={item.year}
                className="relative overflow-hidden rounded-[2rem] border border-[#7a533133] bg-white p-7 shadow-[0_20px_50px_rgba(122,83,49,0.08)]"
              >
                <span className="inline-flex rounded-full bg-[#e4b75b] px-4 py-2 text-sm font-semibold text-[#4b3220]">
                  {item.year}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#3d2a18]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#6f5a44]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="cta" className="space-y-7 py-12 reveal">
          <div className="rounded-[2.5rem] border border-[#7a533133] bg-[#fff7e7] p-10 shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
            <div className="max-w-3xl space-y-6">
              <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
                Siap menambah stok camilan rumah atau oleh-oleh khas Jember?
              </h2>
              <p className="text-base leading-8 text-[#6f5a44]">
                Pesan sekarang lewat WhatsApp atau Tokopedia. Reseller
                dipersilakan menghubungi kami untuk penawaran khusus.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`${waLink}${encodeURIComponent("Saya ingin menjadi reseller Cutella Presto")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#e4b75b] px-6 py-4 text-sm font-semibold text-[#4b3220] shadow-lg shadow-[#7a53312c] transition hover:bg-[#d3a54b]"
                >
                  Pesan via WhatsApp
                </a>
                <a
                  href="https://tk.tokopedia.com/ZS42fTpGn/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#7a533133] bg-white px-6 py-4 text-sm font-semibold text-[#4b3220] transition hover:border-[#7a5331]"
                >
                  Kunjungi Tokopedia
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="kontak" className="space-y-7 py-12 reveal">
          <div className="max-w-3xl">
            <h2 className="font-[var(--font-jakarta)] text-3xl font-bold text-[#3d2a18] sm:text-4xl">
              Kontak &amp; Lokasi
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2.5rem] border border-[#7a533133] bg-white p-8 shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
              <div className="space-y-6 text-[#4b3220]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#68804a]">
                    Alamat
                  </p>
                  <p className="mt-3 text-base leading-7">
                    Perum Bumi Mangli FB 15,16, Kaliwates, Jember, Jawa Timur
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#68804a]">
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/6281325765400?text=Saya%20ingin%20bertanya%20tentang%20Cutella%20Presto"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 block text-base leading-7 text-[#4b3220]"
                  >
                    0813-2576-5400
                  </a>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#68804a]">
                    Email
                  </p>
                  <a
                    href="mailto:srialastri.se@gmail.com"
                    className="mt-2 block text-base leading-7 text-[#4b3220]"
                  >
                    srialastri.se@gmail.com
                  </a>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#68804a]">
                    Marketplace
                  </p>
                  <a
                    href="https://tk.tokopedia.com/ZS42fTpGn/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 block text-base leading-7 text-[#4b3220]"
                  >
                    Tokopedia
                  </a>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <a
                    href="https://instagram.com/cutellapresto"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl bg-[#f6e5cf] px-4 py-3 text-center text-sm font-semibold text-[#4b3220]"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.tiktok.com/@cutellapresto"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl bg-[#f6e5cf] px-4 py-3 text-center text-sm font-semibold text-[#4b3220]"
                  >
                    TikTok
                  </a>
                  <a
                    href="https://facebook.com/cutellapresto"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl bg-[#f6e5cf] px-4 py-3 text-center text-sm font-semibold text-[#4b3220]"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2.5rem] border border-[#7a533133] shadow-[0_20px_50px_rgba(122,83,49,0.08)]">
              <iframe
                title="Lokasi Cutella Presto"
                src="https://www.google.com/maps?q=Perum+Bumi+Mangli+FB+15,16,+Kaliwates,+Jember,+Jawa+Timur&output=embed"
                className="h-full min-h-[320px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#7a533122] bg-[#fff6ea] py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 text-sm text-[#6f5a44] sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-[#3d2a18]">
            Cutella Presto — Keripik singkong presto dari Jember.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#beranda" className="transition hover:text-[#4b3220]">
              Beranda
            </a>
            <a href="#tentang" className="transition hover:text-[#4b3220]">
              Tentang
            </a>
            <a href="#produk" className="transition hover:text-[#4b3220]">
              Produk
            </a>
            <a href="#perjalanan" className="transition hover:text-[#4b3220]">
              Perjalanan
            </a>
            <a href="#kontak" className="transition hover:text-[#4b3220]">
              Kontak
            </a>
          </div>
          <p>© 2026 Cutella Presto. Semua hak dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}
