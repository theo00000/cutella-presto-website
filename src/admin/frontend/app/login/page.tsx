"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getSupabaseClient } from "@/admin/backend/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const normalizedUsername = username.trim().toLowerCase();
    const { error } = await getSupabaseClient().auth.signInWithPassword({ email: `${normalizedUsername}@cutella.local`, password });
    setLoading(false);
    if (error) return toast.error(error.message);
    router.replace("/admin");
    router.refresh();
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#FFF8EC] p-6">
      <form onSubmit={login} className="w-full max-w-md rounded-3xl border border-[#E9DDC9] bg-white p-8 shadow-lg">
        <div className="mb-8 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-xl font-bold text-white">C</div><div><h1 className="text-xl font-bold">Cutella Presto</h1><p className="text-sm text-muted-foreground">Masuk ke Admin Dashboard</p></div></div>
        <div className="space-y-5"><div><Label>Username</Label><Input required value={username} onChange={event => setUsername(event.target.value)} className="mt-2" /></div><div><Label>Password</Label><Input type="password" required value={password} onChange={event => setPassword(event.target.value)} className="mt-2" /></div><Button type="submit" disabled={loading} className="w-full">{loading ? "Memproses..." : "Masuk"}</Button></div>
      </form>
    </main>
  );
}