import { Star } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/server";

type Review = {
  name: string;
  meta: string;
  time: string;
  text: string;
  photo?: string;
  source: "Google" | "Testimoni";
  rating?: number;
};

const googleReviews: Review[] = [];

async function getAdminTestimonials(): Promise<Review[]> {
  try {
    const { data, error } = await createAdminClient()
      .from("testimoni")
      .select("nama, kota, rating, isi, foto")
      .eq("aktif", true)
      .order("created_at", { ascending: false });

    if (error || !data) return [];

    return data.map((item) => ({
      name: item.nama,
      meta: item.kota || "Pelanggan Cutella",
      time: "Testimoni pelanggan",
      text: item.isi,
      photo: item.foto || undefined,
      source: "Testimoni",
      rating: item.rating,
    }));
  } catch {
    return [];
  }
}

function ReviewCard({ item }: { item: Review }) {
  return (
    <div className="flex h-[370px] w-80 shrink-0 flex-col rounded-3xl border border-[#E9DDC9] bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:w-96">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500">
          🔎 {item.source}
        </span>

        <span className="text-xs text-gray-500">{item.time}</span>
      </div>

      {/* Rating */}
      {item.rating && (
        <div className="mt-4 flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`h-5 w-5 ${
                star <= item.rating!
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-200 text-gray-200"
              }`}
            />
          ))}
        </div>
      )}

      {/* Isi */}
      <div className="mt-5 flex-1">
        <p className="line-clamp-5 text-lg leading-8 text-gray-700">
          &ldquo;{item.text}&rdquo;
        </p>
      </div>

      {/* Footer */}
      <div className="mt-6 border-t border-gray-100 pt-5">
        <div className="flex items-center gap-4">
          {item.photo ? (
            <img
              src={item.photo}
              alt={item.name}
              className="h-14 w-14 rounded-full object-cover ring-2 ring-[#E4B75B]/30"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EDF5E2] text-xl font-bold text-[#55723E]">
              {item.name.charAt(0)}
            </div>
          )}

          <div className="min-w-0">
            <h4 className="truncate text-lg font-bold text-[#2F2118]">
              {item.name}
            </h4>

            <p className="text-sm text-gray-500">{item.meta}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function Testimonial() {
  const testimonials = [
    ...googleReviews,
    ...(await getAdminTestimonials()),
  ];

  const track = [...testimonials, ...testimonials];

  return (
    <section
      id="testimoni"
      className="overflow-hidden bg-(--surface-strong) py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
        <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
          Apa Kata Pelanggan
        </span>

        <h2 className="jakarta mt-6 text-3xl font-bold leading-tight text-(--text) sm:text-4xl lg:text-5xl">
          Ulasan Langsung dari Google dan Testimoni
        </h2>

        <p className="mt-6 leading-8 text-(--text-muted)">
          Ulasan Google dan testimoni langsung dari pelanggan Cutella
          Presto.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 shadow-sm">
          <Star className="h-5 w-5 fill-[#E4B75B] text-[#E4B75B]" />

          <span className="font-bold text-(--text)">4.9</span>

          <span className="text-(--text-muted)">
            Kepuasan Pelanggan
          </span>
        </div>
      </div>

      {/* Mobile */}
      <div className="mt-14 flex gap-6 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden">
        {testimonials.map((item, i) => (
          <ReviewCard
            key={`${item.source}-${item.name}-${i}`}
            item={item}
          />
        ))}
      </div>

      {/* Desktop */}
      <div className="marquee-track mt-14 hidden w-max gap-6 sm:flex">
        {track.map((item, i) => (
          <ReviewCard
            key={`${item.source}-${item.name}-${i}`}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}