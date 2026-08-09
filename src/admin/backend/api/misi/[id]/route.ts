import { NextResponse } from "next/server";

import { requireAdmin } from "@/admin/backend/lib/admin-auth";
import { createAdminClient } from "@/admin/backend/lib/supabase/server";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Context) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const { id } = await params;
  const body = await request.json() as { isi?: unknown };
  const isi = typeof body.isi === "string" ? body.isi.trim() : "";
  if (!isi) return NextResponse.json({ error: "Isi misi wajib diisi." }, { status: 400 });
  const supabase = createAdminClient();
  const { data: misi, error } = await supabase.from("misi").update({ isi }).eq("id", id).select("id, isi").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(misi);
}

export async function DELETE(_: Request, { params }: Context) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const { id } = await params;
  const supabase = createAdminClient();
  const { error } = await supabase.from("misi").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}