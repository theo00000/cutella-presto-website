import { NextResponse } from "next/server";

import { createAdminClient, createClient } from "@/admin/backend/lib/supabase/server";

export async function GET() {
  const sessionClient = await createClient();
  const { data: { user } } = await sessionClient.auth.getUser();
  let query = createAdminClient().from("testimoni").select("*").order("created_at", { ascending: false });
  if (!user) query = query.eq("aktif", true);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { data, error } = await createAdminClient().from("testimoni").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
