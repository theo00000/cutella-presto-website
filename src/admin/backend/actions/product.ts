"use server";

import { createClient } from "@/admin/backend/lib/supabase/server";
import { uploadProductImage } from "@/admin/backend/lib/storage";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
  try {
    const supabase = await createClient();

    let photo = "";

    const image = formData.get("photo") as File;

    if (image && image.size > 0) {
      photo = await uploadProductImage(image);
    }

    const price500Value = formData.get("price500") as string;

    const price500 =
      price500Value === ""
        ? null
        : Number(price500Value);

    const { error } = await supabase
      .from("products")
      .insert({
        category_id: null,
        name: formData.get("name"),
        description: formData.get("description"),
        price250: Number(formData.get("price250")),
        price500,
        best_seller: formData.get("best_seller") === "on",
        badge: formData.get("badge"),
        flavor: formData.get("flavor"),
        photo,
        tokped_link: formData.get("tokped_link"),
      });

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/admin/products");
    redirect("/admin/products");
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function updateProduct(
  id: string,
  formData: FormData
) {
  try {
    const supabase = await createClient();

    let photo: string | undefined;

    const image = formData.get("photo") as File;

    if (image && image.size > 0) {
      photo = await uploadProductImage(image);
    }

    const price500Value = formData.get("price500") as string;

    const price500 =
      price500Value === ""
        ? null
        : Number(price500Value);

    const updateData: Record<string, string | number | boolean | null> = {
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? ""),
      price250: Number(formData.get("price250")),
      price500,
      flavor: String(formData.get("flavor") ?? ""),
      badge: String(formData.get("badge") ?? ""),
      best_seller: formData.get("best_seller") === "on",
      tokped_link: String(formData.get("tokped_link") ?? ""),
    };

    // Update foto hanya jika memilih foto baru
    if (photo) {
      updateData.photo = photo;
    }

    const { error } = await supabase
      .from("products")
      .update(updateData)
      .eq("id", id);

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/admin/products");
    redirect("/admin/products");
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function deleteProduct(id: string) {
  try {
    const supabase = await createClient();

    // Ambil data produk
    const { data: product } = await supabase
      .from("products")
      .select("photo")
      .eq("id", id)
      .single();

    // Hapus foto dari Storage
    if (product?.photo) {
      const fileName = product.photo.split("/").pop();

      if (fileName) {
        const { error: storageError } = await supabase.storage
          .from("products")
          .remove([fileName]);

        if (storageError) {
          console.error(storageError);
        }
      }
    }

    // Hapus data dari database
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/admin/products");
    redirect("/admin/products");
  } catch (err) {
    console.error(err);
    throw err;
  }
}