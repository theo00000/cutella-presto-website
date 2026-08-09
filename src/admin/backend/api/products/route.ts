import { NextResponse } from "next/server";

import { requireAdmin } from "@/admin/backend/lib/admin-auth";
import { createAdminClient } from "@/admin/backend/lib/supabase/server";

type DatabaseProduct = {
  id: string;
  name: string | null;
  description: string | null;
  price250: number | null;
  price500: number | null;
  stock?: number | null;
  status?: string | null;
  flavor: string | null;
  badge: string | null;
  best_seller: boolean | null;
  photo: string | null;
  tokped_link: string | null;
  created_at: string | null;
};

const toAdminProduct = (product: DatabaseProduct) => ({
  id: product.id,
  nama: product.name ?? "Produk tanpa nama",
  deskripsi: product.description ?? "",
  harga250: Number(product.price250 ?? 0),
  harga500: Number(product.price500 ?? 0),
  stok: Number(product.stock ?? 1),
  varian: product.flavor ?? "",
  badge: product.badge ?? "",
  bestSeller: Boolean(product.best_seller),
  foto: product.photo ?? "",
  tokopediaLink: product.tokped_link ?? "",
  status: product.status === "Habis" || Number(product.stock ?? 1) <= 0 ? "Habis" : "Tersedia",
  createdAt: product.created_at ?? new Date(0).toISOString(),
});

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json((data as DatabaseProduct[]).map((product) => ({
    ...toAdminProduct(product),
    name: product.name ?? "Produk tanpa nama",
    description: product.description ?? "",
    price250: product.price250 ? `Rp${new Intl.NumberFormat("id-ID").format(product.price250)}` : "",
    price500: product.price500 ? `Rp${new Intl.NumberFormat("id-ID").format(product.price500)}` : null,
    bestSeller: Boolean(product.best_seller),
    badge: product.badge ?? "",
    flavor: product.flavor ?? "",
    photo: product.photo ?? "",
    tokpedLink: product.tokped_link ?? "",
  })));
}

export async function POST(request: Request) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const body = await request.json() as Record<string, unknown>;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .insert({
      category_id: null,
      name: String(body.nama ?? "").trim(),
      description: String(body.deskripsi ?? ""),
      price250: Number(body.harga250 ?? 0),
      price500: Number(body.harga500 ?? 0) || null,
      best_seller: Boolean(body.bestSeller),
      badge: String(body.badge ?? ""),
      flavor: String(body.varian ?? ""),
      photo: String(body.foto ?? ""),
      tokped_link: String(body.tokopediaLink ?? ""),
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(toAdminProduct(data as DatabaseProduct), { status: 201 });
}
