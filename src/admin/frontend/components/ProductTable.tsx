import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
  
  import { Badge } from "@/components/ui/badge";
  import Link from "next/link";
  import { Pencil } from "lucide-react";
  
  import DeleteProductDialog from "./DeleteProductDialog";
interface Product {

    id: string;

    name: string;

    photo: string;

    price250: number;

    price500: number;

    flavor: string;

    best_seller: boolean;

}

interface Props {

    products: Product[];

}

export default function ProductTable({

    products,

}: Props) {

    return (

        <div className="rounded-xl border bg-white">

            <Table>

                <TableHeader>

                    <TableRow>

                        <TableHead>Foto</TableHead>

                        <TableHead>Nama</TableHead>

                        <TableHead>Harga 250g</TableHead>

                        <TableHead>Harga 500g</TableHead>

                        <TableHead>Rasa</TableHead>

                        <TableHead>Best Seller</TableHead>

                        <TableHead>Aksi</TableHead>

                    </TableRow>

                </TableHeader>

                <TableBody>

                    {products.map((product) => (

                        <TableRow key={product.id}>

                            <TableCell>

                                <img

                                    src={product.photo}

                                    alt={product.name}

                                    className="h-16 w-16 rounded-lg object-cover"

                                />

                            </TableCell>

                            <TableCell>

                                {product.name}

                            </TableCell>

                            <TableCell>

                                Rp {product.price250}

                            </TableCell>

                            <TableCell>

                                Rp {product.price500}

                            </TableCell>

                            <TableCell>

                                {product.flavor}

                            </TableCell>

                            <TableCell>

                                {product.best_seller ? (

                                    <Badge>

                                        Ya

                                    </Badge>

                                ) : (

                                    <Badge variant="secondary">

                                        Tidak

                                    </Badge>

                                )}

                            </TableCell>

                            <TableCell>

                                <div className="flex gap-3">

                                <Link href={`/admin/products/${product.id}/edit`}>
  <Pencil
    className="cursor-pointer text-blue-600"
    size={18}
  />
</Link>
<DeleteProductDialog
    id={product.id}
/>

                                </div>

                            </TableCell>

                        </TableRow>

                    ))}

                </TableBody>

            </Table>

        </div>

    );

}
