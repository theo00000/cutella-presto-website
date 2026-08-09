"use server";

import { createClient } from "@/admin/backend/lib/supabase/server";

export async function uploadProductImage(file: File) {
  const supabase = await createClient();

  // Hilangkan spasi pada nama file
  const fileName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;

  const { error } = await supabase.storage
    .from("products") // <-- huruf kecil
    .upload(fileName, file);

  if (error) {
    throw new Error(error.message);
  }

  const {
    data: { publicUrl },
  } = supabase.storage
    .from("products") // <-- huruf kecil
    .getPublicUrl(fileName);

  return publicUrl;
}