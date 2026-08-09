import { NextResponse } from "next/server";

import { requireAdmin } from "@/admin/backend/lib/admin-auth";
import { createAdminClient } from "@/admin/backend/lib/supabase/server";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("misi").select("id, isi").order("urutan");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const body = await request.json() as { isi?: unknown };
  const isi = typeof body.isi === "string" ? body.isi.trim() : "";

  if (!isi) {
    return NextResponse.json({ error: "Isi misi wajib diisi." }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { count } = await supabase.from("misi").select("id", { count: "exact", head: true });
  const { data: misi, error } = await supabase.from("misi").insert({ isi, urutan: count ?? 0 }).select("id, isi").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(misi, { status: 201 });
}