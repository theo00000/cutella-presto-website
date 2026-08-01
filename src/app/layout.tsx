import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Cutella Presto | Keripik Singkong Presto Asli Jember",
  description:
    "Cutella Presto - UMKM keripik singkong presto Jember. Keripik renyah, varian lengkap, bahan lokal tanpa pengawet.",
  metadataBase: new URL("https://cutellapresto.example.com"),
  openGraph: {
    title: "Cutella Presto | Keripik Singkong Presto Asli Jember",
    description:
      "Keripik singkong presto dari Cutella Presto, UMKM Jember. Tekstur renyah, bahan lokal, tanpa pengawet.",
    url: "https://cutellapresto.example.com",
    siteName: "Cutella Presto",
    images: [
      {
        url: "https://placehold.co/1200x630/FEF8EE/7A5331?text=Cutella+Presto",
        width: 1200,
        height: 630,
        alt: "Cutella Presto keripik singkong presto",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Cutella Presto",
              description:
                "UMKM produksi keripik singkong presto di Jember. Produksi keripik singkong renyah tanpa pengawet dengan singkong lokal.",
              image:
                "https://placehold.co/1200x630/FEF8EE/7A5331?text=Cutella+Presto",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Perum Bumi Mangli FB 15,16",
                addressLocality: "Kaliwates",
                addressRegion: "Jawa Timur",
                postalCode: "68122",
                addressCountry: "ID",
              },
              telephone: "+6281325765400",
              email: "srialastri.se@gmail.com",
              url: "https://cutellapresto.example.com",
              openingHours: "Mo,Tu,We,Th,Fr,Sa 08:00-18:00",
            }),
          }}
        />
      </body>
    </html>
  );
}
