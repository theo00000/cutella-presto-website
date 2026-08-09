import { NextResponse } from "next/server";

import { createAdminClient } from "@/admin/backend/lib/supabase/server";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Context) {
  const { id } = await params;
  const body = await request.json();
  const { data, error } = await createAdminClient().from("testimoni").update(body).eq("id", id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function DELETE(_: Request, { params }: Context) {
  const { id } = await params;
  const { error } = await createAdminClient().from("testimoni").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}