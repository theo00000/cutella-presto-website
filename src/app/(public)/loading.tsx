export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top_left,rgba(228,183,91,0.18),transparent_22%),linear-gradient(180deg,#fff7ed_0%,#f8eee2_100%)] text-[#3d2a18]">
      <div className="flex flex-col items-center gap-4 rounded-4xl border border-[#7a533133] bg-white/90 p-10 shadow-[0_30px_90px_rgba(122,83,49,0.08)]">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#e4b75b]/40 border-t-[#7a5331]"></div>
        <p className="text-lg font-semibold">Memuat Cutella Presto...</p>
        <p className="text-sm text-[#6f5a44]">
          Halaman akan tampil dalam beberapa detik.
        </p>
      </div>
    </div>
  );
}
