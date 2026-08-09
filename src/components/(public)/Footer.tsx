import type { ReactNode } from "react";
import Image from "next/image";
import { Clock, Heart, Mail, MapPin, Phone } from "lucide-react";

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2 focus-visible:ring-offset-(--text)";

const menuLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#produk", label: "Produk" },
  { href: "#perjalanan", label: "Perjalanan" },
  { href: "#kontak", label: "Kontak" },
];

const kontakItems = [
  {
    icon: MapPin,
    label: "Perum Bumi Mangli FB 15/16, Kaliwates, Jember",
    href: null,
  },
  { icon: Phone, label: "0813-2576-5400", href: "tel:+6281325765400" },
  {
    icon: Mail,
    label: "srialastri.se@gmail.com",
    href: "mailto:srialastri.se@gmail.com",
  },
];

const socials = [
  {
    href: "https://instagram.com/cutellapresto",
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    href: "https://facebook.com/cutellapresto",
    label: "Facebook",
    path: "M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.494v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z",
  },
  {
    href: "https://www.tiktok.com/@cutellapresto",
    label: "TikTok",
    path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  {
    href: "https://wa.me/6281325765400",
    label: "WhatsApp",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.148.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413",
  },
];

function ColTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
      {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden rounded-t-3xl bg-(--text) text-(--bg) shadow-[0_-20px_50px_-25px_rgba(0,0,0,0.35)] sm:rounded-t-[2.5rem]">
      <div className="h-px w-full bg-linear-to-r from-transparent via-(--accent)/70 to-transparent" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--accent)_13%,transparent),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#beranda"
              className={`flex w-fit items-center gap-3 transition-opacity hover:opacity-80 ${focusRing}`}
            >
              <Image
                src="/logo-cutella-presto-website.svg"
                alt="Cutella Presto"
                width={36}
                height={36}
                className="shrink-0"
              />
              <span className="jakarta text-lg font-bold">Cutella Presto</span>
            </a>

            <p className="mt-4 max-w-sm leading-7 text-(--bg)/60">
              UMKM lokal Jember yang memproduksi keripik singkong presto
              berkualitas sejak tahun 2015 dengan bahan alami tanpa pengawet.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="lg:col-span-2">
            <ColTitle>Menu</ColTitle>
            <ul className="space-y-3 text-(--bg)/60">
              {menuLinks.map((m) => (
                <li key={m.href}>
                  <a
                    href={m.href}
                    className={`block w-fit transition-colors hover:text-(--accent) ${focusRing}`}
                  >
                    {m.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <ColTitle>Kontak</ColTitle>
            <ul className="space-y-4 text-(--bg)/60">
              {kontakItems.map((k) => {
                const Icon = k.icon;
                const content = (
                  <>
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-(--accent)/70"
                    />
                    <span>{k.label}</span>
                  </>
                );

                return (
                  <li key={k.label}>
                    {k.href ? (
                      <a
                        href={k.href}
                        className={`flex w-fit gap-3 transition-colors hover:text-(--accent) ${focusRing}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <p className="flex gap-3">{content}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ColTitle>Ikuti Kami</ColTitle>
            <ul className="space-y-3 text-(--bg)/60">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex w-fit items-center gap-3 transition-colors hover:text-(--accent) ${focusRing}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--bg)/10 text-(--bg)/70 transition-colors duration-200 group-hover:bg-(--accent) group-hover:text-(--text)">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <path d={s.path} />
                      </svg>
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-(--bg)/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-(--bg)/45 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} Cutella Presto. All Rights Reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Dibuat dengan
            <Heart
              aria-hidden="true"
              className="h-3.5 w-3.5 fill-(--accent) text-(--accent)"
            />
            di Jember
          </p>
        </div>
      </div>
    </footer>
  );
}
