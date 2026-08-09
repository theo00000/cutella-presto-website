import { NextResponse } from "next/server";

import { requireAdmin } from "@/admin/backend/lib/admin-auth";
import { createAdminClient } from "@/admin/backend/lib/supabase/server";

type Context = { params: Promise<{ id: string }> };

const toProductUpdate = (body: Record<string, unknown>) => ({
  name: String(body.nama ?? "").trim(),
  description: String(body.deskripsi ?? ""),
  price250: Number(body.harga250 ?? 0),
  price500: Number(body.harga500 ?? 0) || null,
  best_seller: Boolean(body.bestSeller),
  badge: String(body.badge ?? ""),
  flavor: String(body.varian ?? ""),
  photo: String(body.foto ?? ""),
  tokped_link: String(body.tokopediaLink ?? ""),
});

export async function PUT(request: Request, { params }: Context) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const { id } = await params;
  const body = await request.json() as Record<string, unknown>;
  const supabase = createAdminClient();
  const update = "bestSeller" in body && Object.keys(body).length === 1
    ? { best_seller: Boolean(body.bestSeller) }
    : toProductUpdate(body);
  const { error } = await supabase.from("products").update(update).eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}

export async function DELETE(_: Request, { params }: Context) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const { id } = await params;
  const supabase = createAdminClient();
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}