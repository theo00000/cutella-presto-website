"use client";

import { ChevronLeft, ChevronRight, Quote, Sparkles, Star } from "lucide-react";
import { useEffect, useState } from "react";

type Testimoni = { id: string; nama: string; kota: string | null; rating: number | null; isi: string; foto?: string | null };

function ReviewCard({ review, active }: { review: Testimoni; active: boolean }) {
  const rating = review.rating ?? 5;

  return (
    <div
      className={`relative flex h-full shrink-0 flex-col overflow-hidden rounded-4xl bg-white p-6 shadow-lg ring-1 ring-black/5 transition-all duration-500 sm:p-8 ${
        active ? "w-[22rem] scale-100 opacity-100 sm:w-[26rem]" : "w-72 scale-95 opacity-50 sm:w-80"
      }`}
    >
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-(--accent) text-(--accent)" : "fill-(--surface-strong) text-(--surface-strong)"}`} />
        ))}
        <span className="ml-2 text-sm font-bold text-(--text)">{rating.toFixed(1)}</span>
      </div>

      <p className="mt-5 flex-1 leading-7 text-(--text-muted) sm:leading-8">{review.isi}</p>

      <Quote className="absolute bottom-6 right-6 h-9 w-9 text-(--surface-strong)" fill="currentColor" strokeWidth={0} />

      <div className="relative mt-6 flex items-center gap-3">
        {review.foto ? (
          // eslint-disable-next-line @next/next/no-img-element -- foto admin, sumber eksternal bebas
          <img src={review.foto} alt={review.nama} className="h-11 w-11 shrink-0 rounded-full object-cover" />
        ) : (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--accent) font-bold text-(--text)">{review.nama.charAt(0)}</div>
        )}
        <div>
          <p className="font-semibold text-(--text)">{review.nama}</p>
          <p className="text-sm text-(--text-muted)">{review.kota || "Pelanggan"}</p>
        </div>
      </div>
    </div>
  );
}

export default function Ulasan() {
  const [reviews, setReviews] = useState<Testimoni[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("/api/testimoni")
      .then(async (response) => response.ok ? (response.json() as Promise<Testimoni[]>) : [])
      .then(setReviews)
      .catch(() => setReviews([]));
  }, []);

  if (reviews.length === 0) return null;

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + reviews.length) % reviews.length);
  const canNavigate = reviews.length > 1;
  const prev = reviews[(index - 1 + reviews.length) % reviews.length];
  const current = reviews[index];
  const next = reviews[(index + 1) % reviews.length];

  return (
    <section id="ulasan" className="relative overflow-hidden bg-(--surface) py-16 sm:py-20 lg:py-24">
      <div className="absolute left-0 top-10 h-48 w-48 rounded-full bg-[#FFF2D6] opacity-70 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute -right-10 bottom-0 hidden h-72 w-72 rounded-full bg-[#EDF5E2] opacity-60 blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative mx-auto max-w-3xl text-center">
          <Sparkles className="mx-auto h-8 w-8 text-(--accent) sm:absolute sm:left-0 sm:top-1 sm:mx-0" strokeWidth={1.5} />
          <h2 className="jakarta text-3xl font-bold leading-tight text-(--text) sm:text-4xl lg:text-5xl">
            Apa Kata <span className="text-(--accent)">Pelanggan</span>
          </h2>
          <p className="mt-6 leading-8 text-(--text-muted)">Ulasan asli dari pelanggan Cutella Presto di Google Maps.</p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl overflow-hidden sm:mt-16">
          <div className="flex items-stretch justify-center gap-4 sm:gap-6">
            {canNavigate && <div className="hidden md:block"><ReviewCard review={prev} active={false} /></div>}
            <ReviewCard review={current} active />
            {canNavigate && <div className="hidden md:block"><ReviewCard review={next} active={false} /></div>}
          </div>
        </div>

        {canNavigate && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Ulasan sebelumnya"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-(--surface-strong) text-(--text) transition-colors hover:bg-(--surface-strong)/70"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Ulasan berikutnya"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-(--accent) text-(--text) transition-colors hover:bg-[#D8A746]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
