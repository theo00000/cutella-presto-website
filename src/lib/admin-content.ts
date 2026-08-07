type Misi = { id: string; isi: string };

type AdminContent = {
  visi: string;
  misi: Misi[];
};

const initialContent: AdminContent = {
  visi: "Menjadi pilihan utama camilan singkong berkualitas untuk keluarga Indonesia.",
  misi: [
    { id: "misi-1", isi: "Menggunakan bahan baku pilihan dengan kualitas terbaik." },
    { id: "misi-2", isi: "Menyajikan produk yang lezat, praktis, dan terpercaya." },
  ],
};

const globalContent = globalThis as typeof globalThis & {
  cutellaAdminContent?: AdminContent;
};

export const adminContent = globalContent.cutellaAdminContent ??= structuredClone(initialContent);

export type { Misi };
