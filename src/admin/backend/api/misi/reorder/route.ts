import { NextResponse } from "next/server";

import { requireAdmin } from "@/admin/backend/lib/admin-auth";
import { createAdminClient } from "@/admin/backend/lib/supabase/server";

export async function POST(request: Request) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const body = await request.json() as { ids?: unknown };
  if (!Array.isArray(body.ids) || !body.ids.every((id) => typeof id === "string")) {
    return NextResponse.json({ error: "Urutan misi tidak valid." }, { status: 400 });
  }

  const supabase = createAdminClient();
  const results = await Promise.all(body.ids.map((id, urutan) => supabase.from("misi").update({ urutan }).eq("id", id)));
  const failure = results.find((result) => result.error);
  if (failure?.error) return NextResponse.json({ error: failure.error.message }, { status: 500 });
  const { data, error } = await supabase.from("misi").select("id, isi").order("urutan");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}