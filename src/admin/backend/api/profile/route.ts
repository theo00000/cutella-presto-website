import { NextResponse } from "next/server";

import { requireAdmin } from "@/admin/backend/lib/admin-auth";
import { createAdminClient } from "@/admin/backend/lib/supabase/server";

export type SiteProfile = {
  title: string;
  description: string;
  companyInfo: string;
  imageUrl: string;
  imageAlt: string;
  foundedYear: string;
};

const emptyProfile: SiteProfile = {
  title: "",
  description: "",
  companyInfo: "",
  imageUrl: "",
  imageAlt: "",
  foundedYear: "",
};

const toProfile = (data: Record<string, unknown> | null): SiteProfile => ({
  title: typeof data?.profile_title === "string" ? data.profile_title : "",
  description: typeof data?.profile_description === "string" ? data.profile_description : "",
  companyInfo: typeof data?.profile_company_info === "string" ? data.profile_company_info : "",
  imageUrl: typeof data?.profile_image_url === "string" ? data.profile_image_url : "",
  imageAlt: typeof data?.profile_image_alt === "string" ? data.profile_image_alt : "",
  foundedYear: typeof data?.profile_founded_year === "string" ? data.profile_founded_year : "",
});

export async function GET() {
  const { data, error } = await createAdminClient()
    .from("site_settings")
    .select("profile_title, profile_description, profile_company_info, profile_image_url, profile_image_alt, profile_founded_year")
    .eq("id", "default")
    .maybeSingle();

  if (error) {
    // Profile kosong tetap aman ditampilkan ketika migration/data belum tersedia.
    return NextResponse.json({ ...emptyProfile, unavailable: true });
  }

  return NextResponse.json(toProfile(data));
}

export async function PUT(request: Request) {
  const authorization = await requireAdmin();
  if ("error" in authorization) return authorization.error;

  const body = await request.json() as Partial<SiteProfile>;
  const fields = ["title", "description", "companyInfo", "imageUrl", "imageAlt", "foundedYear"] as const;
  if (fields.some((field) => typeof body[field] !== "string")) {
    return NextResponse.json({ error: "Semua field profile harus berupa teks." }, { status: 400 });
  }
  if (!body.title?.trim() || !body.description?.trim() || !body.companyInfo?.trim()) {
    return NextResponse.json({ error: "Judul dan informasi profile wajib diisi." }, { status: 400 });
  }

  const { data, error } = await createAdminClient()
    .from("site_settings")
    .upsert({
      id: "default",
      profile_title: body.title.trim(),
      profile_description: body.description.trim(),
      profile_company_info: body.companyInfo.trim(),
      profile_image_url: body.imageUrl?.trim() ?? "",
      profile_image_alt: body.imageAlt?.trim() ?? "",
      profile_founded_year: body.foundedYear?.trim() ?? "",
      updated_at: new Date().toISOString(),
    })
    .select("profile_title, profile_description, profile_company_info, profile_image_url, profile_image_alt, profile_founded_year")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(toProfile(data));
}
