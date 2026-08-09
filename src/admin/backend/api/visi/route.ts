import { NextResponse } from "next/server";

import { requireAdmin } from "@/admin/backend/lib/admin-auth";
import { createAdminClient } from "@/admin/backend/lib/supabase/server";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("site_settings").select("visi").eq("id", "default").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ isi: data.visi });
}

export async function PUT(request: Request) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const body = await request.json() as { isi?: unknown };

  if (typeof body.isi !== "string") {
    return NextResponse.json({ error: "Isi visi wajib berupa teks." }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("site_settings")
    .upsert({ id: "default", visi: body.isi.trim(), updated_at: new Date().toISOString() })
    .select("visi")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ isi: data.visi });
}