"use client";

import { updateProduct } from "@/admin/backend/actions/product";
import { Button } from "@/components/ui/button";

type Product = {
  id: string;
  name: string;
  description: string;
  price250: number;
  price500: number | null;
  flavor: string;
  badge: string | null;
  best_seller: boolean;
  tokped_link: string | null;
  photo: string;
};

export default function EditProductForm({
  product,
}: {
  product: Product;
}) {
  const updateAction = updateProduct.bind(null, product.id);

  return (
    <form action={updateAction} className="space-y-5">

      <div>
        <label>Nama Produk</label>

        <input
          name="name"
          defaultValue={product.name}
          className="w-full rounded-md border p-2"
        />
      </div>

      <div>
        <label>Deskripsi</label>

        <textarea
          name="description"
          defaultValue={product.description}
          className="w-full rounded-md border p-2"
          rows={4}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <label>Harga250</label>

          <input
            type="number"
            name="price250"
            defaultValue={product.price250}
            className="w-full rounded-md border p-2"
          />
        </div>

        <div>
          <label>Harga500</label>

          <input
            type="number"
            name="price500"
            defaultValue={product.price500 ?? ""}
            className="w-full rounded-md border p-2"
          />
        </div>

      </div>

      <div>
        <label>Rasa</label>

        <select
          name="flavor"
          defaultValue={product.flavor}
          className="w-full rounded-md border p-2"
        >
          <option>Original</option>
          <option>Balado</option>
          <option>Keju</option>
          <option>Jagung Bakar</option>
          <option>Jagung Manis</option>
          <option>Manis</option>
          <option>Sapi Panggang</option>
          <option>Coklat</option>
        </select>
      </div>

      <div>
        <label>Badge</label>

        <input
          name="badge"
          defaultValue={product.badge ?? ""}
          className="w-full rounded-md border p-2"
        />
      </div>

      <div>
        <label>Tokopedia</label>

        <input
          name="tokped_link"
          defaultValue={product.tokped_link ?? ""}
          className="w-full rounded-md border p-2"
        />
      </div>

      <div>

        <img
          src={product.photo}
          className="mb-3 h-40 rounded-lg object-cover"
          alt={product.name}
        />

        <input
          type="file"
          name="photo"
        />

      </div>

      <div className="flex gap-2">

        <input
          type="checkbox"
          name="best_seller"
          defaultChecked={product.best_seller}
        />

        Best Seller

      </div>

      <Button type="submit">
        Update Produk
      </Button>

    </form>
  );
}