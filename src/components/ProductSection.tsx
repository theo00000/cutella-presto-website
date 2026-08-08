"use client";

import { defaultProducts } from "@/lib/product-data";
import ProductCard from "./ProductCard";

export default function ProductSection() {
  return (
    <section id="produk" className="bg-(--surface) py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">
            Produk Kami
          </span>

          <h2 className="mt-6 text-5xl font-bold text-[#3D2A18]">
            Pilihan Varian Favorit
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-center text-lg leading-9 text-[#6F5A44]">
            Semua produk dibuat dari singkong pilihan, tanpa bahan pengawet,
            dengan teknologi presto sehingga menghasilkan tekstur yang lebih
            renyah, gurih, dan nikmat di setiap gigitan.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:justify-items-center">
          {defaultProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
