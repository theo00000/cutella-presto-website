"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getSupabaseClient } from "@/admin/backend/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      <form onSubmit={login} className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E9DDC9] bg-white shadow-lg">
        <div className="border-b border-[#E9DDC9] bg-[radial-gradient(circle_at_top_left,_#FFF1CC,_transparent_58%)] p-8">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#D7A93C] to-[#7A5331] text-xl font-bold text-white shadow-lg shadow-[#7A5331]/30">C</div>
            <div>
              <h1 className="text-xl font-bold text-[#3D2A18]">Cutella Presto</h1>
              <p className="text-sm text-muted-foreground">Masuk ke Admin Dashboard</p>
            </div>
          </div>
        </div>
        <div className="space-y-5 p-8">
          <div>
            <Label>Username</Label>
            <Input required value={username} onChange={event => setUsername(event.target.value)} className="mt-2 border-[#DCC5A0] bg-[#FFFDF9] focus-visible:border-[#A85A1B]" />
          </div>
          <div>
            <Label>Password</Label>
            <div className="relative mt-2">
              <Input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={event => setPassword(event.target.value)}
                className="border-[#DCC5A0] bg-[#FFFDF9] pr-10 focus-visible:border-[#A85A1B]"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full">{loading ? "Memproses..." : "Masuk"}</Button>
        </div>
      </form>
    </main>
  );
}
