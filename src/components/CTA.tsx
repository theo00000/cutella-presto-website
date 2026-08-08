export default function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-[40px] bg-linear-to-r from-[#E4B75B] to-[#D39C21] p-16 text-white shadow-2xl">
          <div className="max-w-3xl">
            <h2 className="text-5xl font-bold">
              Siap Menjadi Reseller atau Membeli Produk Kami?
            </h2>

            <p className="mt-6 text-lg leading-9 text-white/90">
              Hubungi kami sekarang melalui WhatsApp dan dapatkan penawaran
              terbaik untuk pembelian ecer maupun grosir.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/6281325765400"
                target="_blank"
                className="rounded-full bg-white px-8 py-4 text-center font-bold !text-[#000000] hover:!text-[#6a4018] transition hover:scale-105"
              >
                Hubungi WhatsApp
              </a>

              <a
                href="#produk"
                className="rounded-full border border-white px-8 py-4 text-center font-semibold transition hover:bg-white hover:!text-[#6a4018]"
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
