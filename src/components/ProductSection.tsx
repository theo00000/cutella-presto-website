"use client";

import ProductCard from "./ProductCard";
import type { Product } from "@/lib/product-data";

interface Props {
  products: Product[];
}

export default function ProductSection({ products }: Props) {
  return (
    <section id="produk" className="bg-(--surface) py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
            Produk Kami
          </span>

          <h2 className="mt-6 text-3xl font-bold text-[#3D2A18] sm:text-4xl lg:text-5xl">
            Pilihan Varian Favorit
          </h2>

          <p className="mt-8 text-base leading-8 text-[#6F5A44] sm:text-lg sm:leading-9">
            Semua produk dibuat dari singkong pilihan, tanpa bahan pengawet,
            dengan teknologi presto sehingga menghasilkan tekstur yang lebih
            renyah, gurih, dan nikmat di setiap gigitan.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}