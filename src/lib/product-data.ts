export type Product = {
  id: string;
  name: string;
  description: string;
  price250: string;
  price500: string | null;
  bestSeller?: boolean;
  badge?: string;
  flavor: string;
  photo: string;
  tokpedLink?: string;
};

export const STORAGE_KEY = "cutella-presto-products";

export const defaultProducts: Product[] = [
  {
    id: "original",
    name: "Original",
    description:
      "Kriuk original dengan rasa singkong alami, gurih ringan, cocok untuk semua suasana.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
    badge: "Produk Unggulan",
    flavor: "Original",
    photo: "/Produk/cutella_original.jpeg",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
  {
    id: "manis",
    name: "Manis",
    description:
      "Sentuhan gula karamel tipis membuat keripik rasa manis lembut tanpa kehilangan kerenyahan.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    badge: "Manis",
    flavor: "Manis",
    photo: "/Produk/cutella_manis.jpeg",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
  {
    id: "balado",
    name: "Balado",
    description:
      "Perpaduan pedas manis dengan aroma cabe segar yang mengundang selera di setiap gigit.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    flavor: "Balado",
    photo: "/Produk/cutella_balado.png",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
  {
    id: "keju",
    name: "Keju",
    description:
      "Taburan keju gurih memberi sensasi creamy yang memuaskan pada setiap helai keripik.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
    badge: "Produk Unggulan",
    flavor: "Keju",
    photo: "/Produk/cutella_keju.png",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
  {
    id: "sapi-panggang",
    name: "Sapi Panggang",
    description:
      "Rasa daging panggang yang kaya bumbu dan aroma smokey hangat di setiap sajian.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
    badge: "Produk Unggulan",
    flavor: "Sapi Panggang",
    photo: "/Produk/cutella_sapi panggang.jpeg",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
  {
    id: "jagung-bakar",
    name: "Jagung Bakar",
    description:
      "Aroma jagung bakar berpadu dengan bumbu gurih, menghadirkan rasa camilan warung yang otentik.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    bestSeller: true,
    badge: "Produk Unggulan",
    flavor: "Jagung Bakar",
    photo: "/Produk/cutella_jagung bakar.png",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
  {
    id: "jagung-manis",
    name: "Jagung Manis",
    description:
      "Rasa jagung manis alami menyatu sempurna dengan kerenyahan singkong presto.",
    price250: "Rp14.000",
    price500: "Rp26.000",
    flavor: "Jagung Manis",
    photo: "/Produk/cutella_jagung manis.png",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
  {
    id: "coklat",
    name: "Coklat",
    description:
      "Coklat manis krim yang bersahaja jadi pelengkap hangat untuk khazanah camilan singkong.",
    price250: "Rp16.000",
    price500: null,
    flavor: "Coklat",
    photo: "/Produk/cutella_coklat.png",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
];
