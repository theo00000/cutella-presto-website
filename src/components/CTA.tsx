export default function CTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-r from-[#E4B75B] to-[#D39C21] p-8 text-white shadow-2xl sm:rounded-[40px] sm:p-12 lg:p-16">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <h2 className="text-2xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Siap Menjadi Reseller atau Membeli Produk Kami?
            </h2>

            <p className="mt-6 leading-8 text-white/90 sm:text-lg sm:leading-9">
              Hubungi kami sekarang melalui WhatsApp dan dapatkan penawaran
              terbaik untuk pembelian ecer maupun grosir.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/6281325765400"
                target="_blank"
                className="rounded-full bg-white px-8 py-4 text-center font-bold text-[#000000] transition hover:scale-105 hover:text-[#6a4018]"
              >
                Hubungi WhatsApp
              </a>

              <a
                href="#produk"
                className="rounded-full border border-white px-8 py-4 text-center font-semibold transition hover:bg-white hover:text-[#6a4018]"
              >
                Lihat Produk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
