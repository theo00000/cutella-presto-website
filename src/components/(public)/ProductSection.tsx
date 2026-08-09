"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export type Product = {
  id: string;
  name: string;
  description: string;
  price250: string;
  price500: string | null;
  bestSeller: boolean;
  badge: string;
  flavor: string;
  photo: string;
  tokpedLink: string;
};

export default function ProductSection() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then(async (response) => response.ok ? (response.json() as Promise<Product[]>) : [])
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  return (
    <section id="produk" className="bg-(--surface) py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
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
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
