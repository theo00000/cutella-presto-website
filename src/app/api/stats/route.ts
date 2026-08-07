import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

type ProductSummary = {
  flavor: string | null;
  best_seller: boolean | null;
  stock?: number | null;
  status?: string | null;
};

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select("*");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const products = (data ?? []) as ProductSummary[];
  const habis = products.filter(
    (product) => product.status === "Habis" || Number(product.stock ?? 1) <= 0,
  ).length;

  return NextResponse.json({
    total: products.length,
    bestSeller: products.filter((product) => product.best_seller).length,
    varian: new Set(products.map((product) => product.flavor).filter(Boolean)).size,
    habis,
    aktif: products.length - habis,
  });
}
