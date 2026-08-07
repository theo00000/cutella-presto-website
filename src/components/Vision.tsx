import { createAdminClient } from "@/lib/supabase/server";

const fallbackVisi = "Menjadi pelopor keripik singkong presto berkualitas yang dikenal luas oleh masyarakat Indonesia dengan mengutamakan kualitas, inovasi, dan kepuasan pelanggan.";
const fallbackMisi = [
  "Menghasilkan keripik berkualitas tinggi.",
  "Menjaga proses produksi yang higienis.",
  "Mendukung petani lokal Jember.",
  "Mengembangkan inovasi rasa baru.",
  "Memberikan pelayanan terbaik kepada pelanggan.",
];

async function getVisionContent() {
  try {
    const supabase = createAdminClient();
    const [{ data: settings }, { data: missions }] = await Promise.all([
      supabase.from("site_settings").select("visi").eq("id", "default").single(),
      supabase.from("misi").select("isi").order("urutan"),
    ]);

    return {
      visi: settings?.visi || fallbackVisi,
      misi: missions?.map((mission) => mission.isi).filter(Boolean) || fallbackMisi,
    };
  } catch {
    return { visi: fallbackVisi, misi: fallbackMisi };
  }
}

export default async function Vision() {
  const { visi, misi } = await getVisionContent();

  return (
    <section className="bg-[#FFF8EC] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="rounded-full bg-[#EDF5E2] px-5 py-2 font-semibold text-[#55723E]">Visi & Misi</span>
          <h2 className="mt-6 text-5xl font-bold text-[#3D2A18] jakarta">Komitmen Kami</h2>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          <div className="rounded-[36px] bg-white p-10 shadow-xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E4B75B] text-3xl">👁️</div>
            <h3 className="text-3xl font-bold text-[#3D2A18]">Visi</h3>
            <p className="mt-6 leading-9 text-[#6F5A44]">{visi}</p>
          </div>

          <div className="rounded-[36px] bg-[#FFF4DF] p-10 shadow-xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#D7A93C] text-3xl">🚀</div>
            <h3 className="text-3xl font-bold text-[#3D2A18]">Misi</h3>
            <ul className="mt-6 space-y-5 leading-8 text-[#6F5A44]">
              {misi.map((item) => <li key={item}>✔ {item}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: "10+", label: "Tahun Berdiri" },
            { value: "8", label: "Varian Rasa" },
            { value: "100%", label: "Tanpa Pengawet" },
            { value: "1000+", label: "Pelanggan" },
          ].map((item) => (
            <div key={item.label} className="rounded-3xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-2">
              <h3 className="text-5xl font-bold text-[#D7A93C]">{item.value}</h3>
              <p className="mt-3 text-[#6F5A44]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
