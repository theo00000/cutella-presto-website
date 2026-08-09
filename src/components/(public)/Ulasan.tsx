import { Quote } from "lucide-react";
import { defaultUlasan } from "@/lib/ulasan-data";

export default function Ulasan() {
  return (
    <section
      id="ulasan"
      className="relative overflow-hidden bg-(--surface) py-16 sm:py-20 lg:py-24"
    >
      <div className="absolute left-0 top-10 h-48 w-48 rounded-full bg-[#FFF2D6] opacity-70 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute -right-10 bottom-0 hidden h-72 w-72 rounded-full bg-[#EDF5E2] opacity-60 blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="jakarta text-3xl font-bold leading-tight text-(--text) sm:text-4xl lg:text-5xl">
            Apa Kata Pelanggan
          </h2>

          <p className="mt-6 leading-8 text-(--text-muted)">
            Ulasan asli dari pelanggan Cutella Presto di Google Maps.
          </p>
        </div>

        <div className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:mt-16">
          <div className="animate-marquee flex w-max gap-6 sm:gap-8">
            {[...defaultUlasan, ...defaultUlasan].map((review, i) => (
              <div
                key={`${review.name}-${i}`}
                className="relative flex w-80 shrink-0 flex-col rounded-4xl bg-white p-6 shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:w-96 sm:p-8"
              >
                <span className="absolute right-5 top-5 rounded-full bg-(--surface-strong) px-3 py-1 text-[10px] font-bold text-(--text-muted)">
                  Google
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-(--surface-strong)">
                  <Quote
                    className="h-6 w-6 text-(--accent)"
                    strokeWidth={1.75}
                    fill="currentColor"
                  />
                </div>

                <p className="mt-5 leading-7 text-(--text-muted) sm:leading-8">
                  {review.text}
                </p>

                <div className="mt-auto flex items-center gap-3 pt-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--accent) font-bold text-(--text)">
                    {review.name.charAt(0)}
                  </div>

                  <div>
                    <p className="font-semibold text-(--text)">
                      {review.name}
                    </p>
                    <p className="text-sm text-(--text-muted)">
                      {review.meta} · {review.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
