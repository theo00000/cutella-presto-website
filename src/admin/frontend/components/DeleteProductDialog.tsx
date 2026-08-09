"use client";

import { deleteProduct } from "@/admin/backend/actions/product";
import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Trash2 } from "lucide-react";

interface Props {
  id: string;
}

export default function DeleteProductDialog({ id }: Props) {
  const deleteAction = deleteProduct.bind(null, id);

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="destructive" size="icon">
            <Trash2 className="h-4 w-4" />
          </Button>
        }
      />

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Hapus Produk?
          </AlertDialogTitle>

          <AlertDialogDescription>
            Produk yang dihapus tidak dapat dikembalikan dan foto juga akan dihapus dari Storage.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>
            Batal
          </AlertDialogCancel>

          <form action={deleteAction}>
            <AlertDialogAction
              type="submit"
              variant="destructive"
            >
              Hapus
            </AlertDialogAction>
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}