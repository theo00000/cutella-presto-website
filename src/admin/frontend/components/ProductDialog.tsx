"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { createProduct } from "@/admin/backend/actions/product";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ProductDialog() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Produk
          </Button>
        }
      />

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Tambah Produk</DialogTitle>
        </DialogHeader>

        <form action={createProduct} className="space-y-5">
          {/* Nama */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Nama Produk
            </label>

            <input
              name="name"
              required
              className="w-full rounded-md border p-2"
            />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Deskripsi
            </label>

            <textarea
              name="description"
              rows={4}
              className="w-full rounded-md border p-2"
            />
          </div>

          {/* Harga */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Harga 250g
              </label>

              <input
                type="number"
                name="price250"
                required
                className="w-full rounded-md border p-2"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Harga 500g
              </label>

              <input
                type="number"
                name="price500"
                className="w-full rounded-md border p-2"
              />
            </div>
          </div>

          {/* Rasa */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Rasa
            </label>

            <select
              name="flavor"
              className="w-full rounded-md border p-2"
            >
              <option value="Original">Original</option>
              <option value="Balado">Balado</option>
              <option value="Keju">Keju</option>
              <option value="Jagung Bakar">Jagung Bakar</option>
              <option value="Jagung Manis">Jagung Manis</option>
              <option value="Manis">Manis</option>
              <option value="Sapi Panggang">Sapi Panggang</option>
              <option value="Coklat">Coklat</option>
            </select>
          </div>

          {/* Badge */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Badge
            </label>

            <input
              name="badge"
              placeholder="Contoh: Produk Unggulan"
              className="w-full rounded-md border p-2"
            />
          </div>

          {/* Tokopedia */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Link Tokopedia
            </label>

            <input
              name="tokped_link"
              placeholder="https://tokopedia..."
              className="w-full rounded-md border p-2"
            />
          </div>

          {/* Foto */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Foto Produk
            </label>

            <input
              type="file"
              name="photo"
              accept="image/*"
              className="w-full rounded-md border p-2"
            />
          </div>

          {/* Best Seller */}
          <div className="flex items-center gap-3">
            <input
              id="best_seller"
              type="checkbox"
              name="best_seller"
            />

            <label htmlFor="best_seller">
              Jadikan Best Seller
            </label>
          </div>

          {/* Tombol */}
          <div className="flex justify-end gap-2 pt-4">
            <Button type="submit">
              Simpan Produk
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}