import { createClient } from "@/lib/supabase/server";
import ProductTable from "@/components/admin/ProductTable";
import ProductDialog from "@/components/admin/ProductDialog";

export default async function ProductsPage() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="text-red-500">
        Gagal mengambil produk: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>

          <p className="text-muted-foreground">
            Kelola seluruh produk Cutella.
          </p>
        </div>

        <ProductDialog />
      </div>

      <ProductTable products={products ?? []} />
    </div>
  );
}