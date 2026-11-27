export type Workshop = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  medium: string;
  duration: string;
  price: number;
  description: string;
  result: string;
  sessions: { day: string; time: string }[];
};
export const workshops: Workshop[] = [
  {
    id: "cukil",
    image: "/images/cukil.webp",
    imageAlt: "Motif daun dari cukil lino tercetak pada kertas.",
    title: "Cukil lino",
    medium: "Cetak tinggi",
    duration: "3 jam",
    price: 235000,
    description:
      "Cukil garis pada lembar lino, ratakan tinta, lalu gosok cetakanmu hingga gambar berpindah ke kertas.",
    result: "Sepasang kartu pos",
    sessions: [
      { day: "Sabtu", time: "09.00–12.00" },
      { day: "Minggu", time: "13.00–16.00" },
    ],
  },
  {
    id: "sablon",
    image: "/images/sablon.webp",
    imageAlt: "Bidang warna geometris bertumpuk membentuk bejana.",
    title: "Sablon kertas",
    medium: "Cetak saring",
    duration: "3 jam",
    price: 250000,
    description:
      "Potong stensil, pasang di bingkai, dan tarik rakel untuk menumpuk dua lapisan warna.",
    result: "Poster dua warna",
    sessions: [{ day: "Minggu", time: "09.00–12.00" }],
  },
  {
    id: "monotipe",
    image: "/images/monotipe.webp",
    imageAlt: "Daun pakis pada selembar hasil latihan monotipe.",
    title: "Monotipe",
    medium: "Cetak tunggal",
    duration: "2 jam",
    price: 185000,
    description:
      "Sapukan tinta di pelat licin, atur teksturnya, lalu angkat satu cetakan yang bentuknya selalu berbeda.",
    result: "Selembar karya A4",
    sessions: [{ day: "Sabtu", time: "14.00–16.00" }],
  },
];

export const instructor = {
  name: "Dara Puspita",
  role: "Pengajar seni grafis",
  bio: "Dara membuka kelas dengan mencoba tinta di kertas sisa. Setelah peserta menemukan garis yang mereka suka, ia mendampingi tiap meja sampai lembar pertama selesai dicetak.",
  preparation:
    "Kenakan baju yang boleh terkena tinta. Kertas, tinta, dan alat untuk setiap latihan sudah disiapkan di studio.",
};
