"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Sparkles, Star } from "lucide-react";
import { useEffect, useState } from "react";

type Testimoni = {
  id: string;
  nama: string;
  kota: string | null;
  rating: number | null;
  isi: string;
  foto?: string | null;
};

function ReviewCard({
  review,
  active,
}: {
  review: Testimoni;
  active: boolean;
}) {
  const rating = review.rating ?? 5;

  return (
    <div
      className={`relative flex h-full shrink-0 flex-col rounded-4xl bg-white p-6 shadow-lg ring-1 ring-black/5 transition-all duration-500 sm:p-8 ${
        active
          ? "w-80 scale-100 opacity-100 sm:w-96"
          : "w-64 scale-95 opacity-50 sm:w-72"
      }`}
    >
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rating ? "fill-(--accent) text-(--accent)" : "fill-(--surface-strong) text-(--surface-strong)"}`}
          />
        ))}
        <span className="ml-2 text-sm font-bold text-(--text)">
          {rating.toFixed(1)}
        </span>
      </div>

      <p
        className={`mt-5 flex-1 leading-7 text-(--text-muted) sm:leading-8 ${active ? "" : "line-clamp-3"}`}
      >
        {review.isi}
      </p>

      {active && (
        <Quote
          className="absolute bottom-6 right-6 h-9 w-9 text-(--surface-strong)"
          fill="currentColor"
          strokeWidth={0}
        />
      )}

      <div className="relative mt-auto flex items-center gap-3 pt-6">
        {review.foto ? (
          // eslint-disable-next-line @next/next/no-img-element -- foto admin, sumber eksternal bebas
          <img
            src={review.foto}
            alt={review.nama}
            className="h-11 w-11 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--accent) font-bold text-(--text)">
            {review.nama.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold text-(--text)">{review.nama}</p>
          <p className="text-sm text-(--text-muted)">
            {review.kota || "Pelanggan"}
          </p>
        </div>
      </div>
    </div>
  );
}

const slideVariants = {
  enter: (dir: 1 | -1) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: 1 | -1) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

// Gabungan jarak + kecepatan drag, biar swipe cepat-pendek tetap kehitung
// walau belum sejauh threshold jarak murni. Pola standar dari framer-motion.
const swipePower = (offset: number, velocity: number) =>
  Math.abs(offset) * velocity;

export default function Ulasan() {
  const [reviews, setReviews] = useState<Testimoni[]>([]);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    fetch("/api/testimoni")
      .then(async (response) =>
        response.ok ? (response.json() as Promise<Testimoni[]>) : [],
      )
      .then(setReviews)
      .catch(() => setReviews([]));
  }, []);

  if (reviews.length === 0) return null;

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((i) => (i + dir + reviews.length) % reviews.length);
  };
  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const power = swipePower(info.offset.x, info.velocity.x);
    if (power < -10000) go(1);
    else if (power > 10000) go(-1);
  };

  const canNavigate = reviews.length > 1;
  const prev = reviews[(index - 1 + reviews.length) % reviews.length];
  const current = reviews[index];
  const next = reviews[(index + 1) % reviews.length];

  return (
    <section
      id="ulasan"
      className="relative overflow-hidden bg-(--surface) py-16 sm:py-20 lg:py-24"
    >
      <div className="absolute left-0 top-10 h-48 w-48 rounded-full bg-[#FFF2D6] opacity-70 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute -right-10 bottom-0 hidden h-72 w-72 rounded-full bg-[#EDF5E2] opacity-60 blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative mx-auto max-w-3xl text-center">
          <Sparkles
            className="mx-auto h-8 w-8 text-(--accent) sm:absolute sm:left-0 sm:top-1 sm:mx-0"
            strokeWidth={1.5}
          />
          <h2 className="jakarta text-3xl font-bold leading-tight text-(--text) sm:text-4xl lg:text-5xl">
            Apa Kata <span className="text-(--accent)">Pelanggan</span>
          </h2>
          <p className="mt-6 leading-8 text-(--text-muted)">
            Ulasan asli dari pelanggan Cutella Presto di Google Maps.
          </p>
        </div>

        <div className="mt-12 sm:mt-16">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
              drag={canNavigate ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleDragEnd}
              className={`flex items-stretch justify-center gap-4 sm:gap-6 ${canNavigate ? "cursor-grab active:cursor-grabbing" : ""}`}
            >
              {canNavigate && (
                <div className="hidden xl:block">
                  <ReviewCard review={prev} active={false} />
                </div>
              )}
              <ReviewCard review={current} active />
              {canNavigate && (
                <div className="hidden xl:block">
                  <ReviewCard review={next} active={false} />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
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
