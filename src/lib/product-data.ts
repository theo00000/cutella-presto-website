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
    photo: "https://placehold.co/420x360/fff4e5/7a5331?text=Original",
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
    photo: "https://placehold.co/420x360/fff0f0/7a5331?text=Manis",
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
    photo: "https://placehold.co/420x360/ffe8dc/7a5331?text=Balado",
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
    photo: "https://placehold.co/420x360/fff9d6/7a5331?text=Keju",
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
    photo: "https://placehold.co/420x360/ffe2cd/7a5331?text=Sapi+Panggang",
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
    photo: "https://placehold.co/420x360/fff1d8/7a5331?text=Jagung+Bakar",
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
    photo: "https://placehold.co/420x360/fff8dc/7a5331?text=Jagung+Manis",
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
    photo: "https://placehold.co/420x360/f7e9f0/7a5331?text=Coklat",
    tokpedLink: "https://tk.tokopedia.com/ZS42fTpGn/",
  },
];
