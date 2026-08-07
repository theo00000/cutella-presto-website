import { Star } from "lucide-react";

// Ulasan asli dari Google Business Profile Cutella Presto (dipaste manual oleh owner).
// Nanti kalau sudah ada website admin, array ini tinggal diganti hasil fetch dari sana.
const testimonials = [
  {
    name: "Naila Indi Safitri",
    meta: "1 ulasan",
    time: "8 bulan lalu",
    text: "Camilannya enak banget asli, harus coba sih, varian coklat best banget 👍🏻👍🏻",
  },
  {
    name: "Nindy Nining",
    meta: "8 ulasan · 4 foto",
    time: "4 bulan lalu",
    text: "Oleh-oleh keripik presto yang recommended.",
  },
  {
    name: "Nasrudin Udin",
    meta: "1 ulasan",
    time: "4 tahun lalu",
    text: "Bagi anda yang ingin membeli oleh-oleh khas Jember, di sinilah tempat produsennya Keripik Singkong Cutella Presto, siap melayani pengiriman dalam dan luar kota.",
  },
  {
    name: "Reza Prabowo",
    meta: "Local Guide · 28 ulasan · 6 foto",
    time: "3 tahun lalu",
    text: "Mantaaap, usaha modern yang sangat inovatif.",
  },
];

function GoogleBadge() {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-(--text-muted)">
      <span aria-hidden className="text-sm">🔍</span>
      Google
    </span>
  );
}

function TestimonialCard({
  item,
}: {
  item: (typeof testimonials)[number];
}) {
  return (
    <div className="w-80 shrink-0 rounded-3xl border border-(--border) bg-white p-6 shadow-lg sm:w-96">
      <div className="flex items-center justify-between">
        <GoogleBadge />
        <span className="text-xs text-(--text-muted)">{item.time}</span>
      </div>

      <p className="mt-4 leading-7 text-(--text-muted)">&ldquo;{item.text}&rdquo;</p>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDF5E2] font-bold text-[#55723E]">
          {item.name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-(--text)">{item.name}</p>
          <p className="text-xs text-(--text-muted)">{item.meta}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonial() {
  const track = [...testimonials, ...testimonials];

  return (
    <section id="testimoni" className="overflow-hidden bg-(--surface-strong) py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
        <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
          Apa Kata Pelanggan
        </span>

        <h2 className="mt-6 jakarta text-3xl font-bold leading-tight text-(--text) sm:text-4xl lg:text-5xl">
          Ulasan Langsung dari Google
        </h2>

        <p className="mt-6 leading-8 text-(--text-muted)">
          Sebagian ulasan dari pelanggan Cutella Presto di Google.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 shadow-sm">
          <Star className="h-5 w-5 fill-[#E4B75B] text-[#E4B75B]" strokeWidth={1.75} />
          <span className="font-bold text-(--text)">4.9</span>
          <span className="text-(--text-muted)">Kepuasan Pelanggan</span>
        </div>
      </div>

      {/* Mobile: plain swipeable strip, no animation — the infinite
          marquee below runs forever and isn't worth the battery/CPU
          cost on phones. sm+: auto-scrolling marquee. */}
      <div className="mt-14 flex gap-6 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden">
        {testimonials.map((item) => (
          <TestimonialCard key={item.name} item={item} />
        ))}
      </div>

      <div className="mt-14 hidden w-max gap-6 marquee-track sm:flex">
        {track.map((item, i) => (
          <TestimonialCard key={`${item.name}-${i}`} item={item} />
        ))}
      </div>
    </section>
  );
}
