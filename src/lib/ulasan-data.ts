export type Ulasan = {
  name: string;
  meta: string;
  time: string;
  text: string;
};

export const defaultUlasan: Ulasan[] = [
  {
    name: "Naila Indi Safitri",
    meta: "1 ulasan",
    time: "9 bulan lalu",
    text: "Camilannya enak banget, asli harus coba sih, varian coklat best banget 👍🏻👍🏻",
  },
  {
    name: "Nindy Nining",
    meta: "8 ulasan · 4 foto",
    time: "4 bulan lalu",
    text: "Oleh-oleh kripik presto yang recommended.",
  },
  {
    name: "Nasrudin Udin",
    meta: "1 ulasan",
    time: "4 tahun lalu",
    text: "Bagi anda yang ingin membeli oleh-oleh khas Jember, di sinilah tempat produsennya Keripik Singkong Cutella Presto, siap melayani pengiriman dalam dan luar kota.",
  },
  {
    name: "Reza Prabowo",
    meta: "Local Guide · 28 ulasan · 6 foto",
    time: "3 tahun lalu",
    text: "Mantaaap, usaha modern yang sangat inovatif.",
  },
];
