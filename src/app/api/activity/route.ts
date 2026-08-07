import { NextResponse } from "next/server";

// Aktivitas belum disimpan sebagai entitas terpisah. Mengembalikan daftar kosong
// membuat dashboard tetap dapat dimuat sampai pencatatan aktivitas ditambahkan.
export async function GET() {
  return NextResponse.json([]);
}
