import { NextResponse } from "next/server";

import { createAdminClient, createClient } from "@/admin/backend/lib/supabase/server";

/** Validates the current Supabase session and ownership of the configured admin. */
export async function requireAdmin() {
  const sessionClient = await createClient();
  const {
    data: { user },
  } = await sessionClient.auth.getUser();

  if (!user) {
    return { error: NextResponse.json({ error: "Sesi admin tidak ditemukan. Silakan masuk kembali." }, { status: 401 }) };
  }

  const { data, error } = await createAdminClient()
    .from("site_settings")
    .select("auth_user_id")
    .eq("id", "default")
    .single();

  if (error || !data?.auth_user_id || data.auth_user_id !== user.id) {
    return { error: NextResponse.json({ error: "Anda tidak berwenang mengakses data admin." }, { status: 403 }) };
  }

  return { user };
}
