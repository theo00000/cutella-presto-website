export default function Contact() {
  return (
    <section id="kontak" className="bg-(--surface) py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="space-y-8">
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
            Kontak
          </span>

          <h2 className="mt-6 text-5xl font-bold text-(--text)">
            Hubungi Kami
          </h2>

          <p className="max-w-xl text-lg leading-8 text-(--text-muted)">
            Untuk pemesanan, reseller, dan pertanyaan produk, tim kami siap
            membantu lewat WhatsApp atau email.
          </p>

          <div className="mt-10 grid gap-6">
            {[
              {
                title: "📍 Alamat",
                body: "Perum Bumi Mangli FB 15/16, Kaliwates, Jember",
              },
              {
                title: "📞 WhatsApp",
                body: "0813-2576-5400",
              },
              {
                title: "✉️ Email",
                body: "srialastri.se@gmail.com",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-6 shadow-lg border border-(--border)"
              >
                <h3 className="font-bold text-xl text-(--primary-dark)">
                  {item.title}
                </h3>
                <p className="mt-3 leading-8 text-(--text-muted)">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/6281325765400"
            target="_blank"
            className="inline-flex rounded-full bg-(--accent) px-8 py-4 text-sm font-semibold text-(--text) shadow-lg transition hover:-translate-y-1 hover:bg-[#d8a746]"
          >
            Hubungi via WhatsApp
          </a>
        </div>

        <div className="overflow-hidden rounded-[36px] border border-(--border) shadow-xl">
          <iframe
            title="Maps"
            src="https://www.google.com/maps?q=Perum+Bumi+Mangli+FB+15,16,+Jember&output=embed"
            className="h-full min-h-80 w-full sm:min-h-130"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
