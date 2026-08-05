import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-24 bg-[#2F2118] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 sm:gap-12 py-16 md:grid-cols-4">
        {/* Logo */}

        <div className="sm:col-span-2 md:col-span-1">
          <a href="#beranda" className="group mb-5 flex items-center gap-3">
            <Image
              src="/logo-cutella-presto-website.svg"
              alt="Cutella"
              width={56}
              height={56}
              className="transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
            />

            <div>
              <h2 className="text-xl font-bold">Cutella Presto</h2>

              <p className="text-sm text-gray-300">Keripik Singkong Premium</p>
            </div>
          </a>

          <p className="max-w-sm leading-7 text-gray-300">
            UMKM lokal Jember yang memproduksi keripik singkong presto
            berkualitas sejak tahun 2015 dengan bahan alami tanpa pengawet.
          </p>
        </div>

        {/* Menu */}

        <div>
          <h3 className="mb-5 border-l-2 border-[#E4B75B] pl-3 text-lg font-semibold">Menu</h3>

          <div className="space-y-3">
            <a href="#beranda" className="block text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]">
              Beranda
            </a>

            <a href="#tentang" className="block text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]">
              Tentang
            </a>

            <a href="#produk" className="block text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]">
              Produk
            </a>

            <a href="#perjalanan" className="block text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]">
              Perjalanan
            </a>

            <a href="#kontak" className="block text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]">
              Kontak
            </a>
          </div>
        </div>

        {/* Kontak */}

        <div>
          <h3 className="mb-5 border-l-2 border-[#E4B75B] pl-3 text-lg font-semibold">Kontak</h3>

          <div className="space-y-4 text-gray-300">
            <p>
              📍 Perum Bumi Mangli FB 15/16
              <br />
              Kaliwates, Jember
            </p>

            <p>📞 0813-2576-5400</p>

            <p>✉️ srialastri.se@gmail.com</p>
          </div>
        </div>

        {/* Sosial */}

        <div>
          <h3 className="mb-5 border-l-2 border-[#E4B75B] pl-3 text-lg font-semibold">Ikuti Kami</h3>

          <div className="space-y-3">
            <a
              href="https://instagram.com/cutellapresto"
              target="_blank"
              className="flex items-center gap-2 text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]"
            >
              📸 Instagram
            </a>

            <a
              href="https://facebook.com/cutellapresto"
              target="_blank"
              className="flex items-center gap-2 text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]"
            >
              📘 Facebook
            </a>

            <a
              href="https://www.tiktok.com/@cutellapresto"
              target="_blank"
              className="flex items-center gap-2 text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]"
            >
              🎵 TikTok
            </a>

            <a
              href="https://wa.me/6281325765400"
              target="_blank"
              className="flex items-center gap-2 text-gray-300 transition hover:translate-x-1 hover:text-[#E4B75B]"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-sm text-gray-400 sm:px-6 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Cutella Presto. All Rights Reserved.
          </p>

          <p>Made with ❤️ in Jember</p>
        </div>
      </div>
    </footer>
  );
}
