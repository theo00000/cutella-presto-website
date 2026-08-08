import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      <Card className="p-6">
        <h2 className="text-sm text-gray-500">
          Total Produk
        </h2>

        <p className="mt-2 text-3xl font-bold">
          0
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="text-sm text-gray-500">
          Hero
        </h2>

        <p className="mt-2 text-3xl font-bold">
          1
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="text-sm text-gray-500">
          Gallery
        </h2>

        <p className="mt-2 text-3xl font-bold">
          0
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="text-sm text-gray-500">
          Contact
        </h2>

        <p className="mt-2 text-3xl font-bold">
          1
        </p>
      </Card>
    </div>
  );
}