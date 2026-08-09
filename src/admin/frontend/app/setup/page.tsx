"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminSetupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ admin_name: "Admin Cutella", admin_username: "admin", new_password: "", confirm_password: "", setup_secret: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const response = await fetch("/api/pengaturan", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const result = await response.json();
    setLoading(false);
    if (!response.ok) return toast.error(result.error ?? "Setup gagal");
    toast.success("Akun admin dibuat. Silakan masuk.");
    router.replace("/admin/login");
  };

  return <main className="grid min-h-screen place-items-center bg-[#FFF8EC] p-6"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-[#E9DDC9] bg-white p-8 shadow-lg"><h1 className="text-2xl font-bold">Setup Admin Pertama</h1><p className="mt-1 text-sm text-muted-foreground">Buat username dan password untuk masuk ke dashboard.</p><div className="mt-6 space-y-4"><div><Label>Nama</Label><Input value={form.admin_name} onChange={e => setForm({ ...form, admin_name: e.target.value })} className="mt-2" /></div><div><Label>Username</Label><Input value={form.admin_username} onChange={e => setForm({ ...form, admin_username: e.target.value })} className="mt-2" /></div><div><Label>Password</Label><Input type="password" value={form.new_password} onChange={e => setForm({ ...form, new_password: e.target.value })} className="mt-2" /></div><div><Label>Konfirmasi Password</Label><Input type="password" value={form.confirm_password} onChange={e => setForm({ ...form, confirm_password: e.target.value })} className="mt-2" /></div><div><Label>Kode Setup</Label><Input type="password" value={form.setup_secret} onChange={e => setForm({ ...form, setup_secret: e.target.value })} className="mt-2" placeholder="Dari ADMIN_SETUP_SECRET di server" /></div><Button className="w-full" disabled={loading}>{loading ? "Membuat..." : "Buat Akun Admin"}</Button></div></form></main>;
}