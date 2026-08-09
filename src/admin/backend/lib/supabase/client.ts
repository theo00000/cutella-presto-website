import { createBrowserClient } from "@supabase/ssr";

let client: ReturnType<typeof createBrowserClient> | undefined;

/**
 * Lazy singleton: dibuat saat pertama dipakai, bukan saat modul di-import.
 * Modul ini diimport dari halaman client (`login`, dashboard) yang tetap
 * di-render-server-kan sekali saat build; kalau client dibuat langsung di
 * top-level, env Supabase yang kosong di satu deploy bisa bikin SELURUH
 * build gagal, bukan cuma halaman admin.
 */
export function getSupabaseClient() {
  return (client ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  ));
}
