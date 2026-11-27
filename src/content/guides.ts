export const guides = [
  {
    slug: "memilih-kelas",
    title: "Memilih kelas pertama",
    intro: "Cocokkan hasil akhir dengan cara bekerja yang kamu sukai.",
    sections: [
      [
        "Mulai dari hasilnya",
        "Jika kamu ingin membuat beberapa cetakan dari satu pola, lihat kelas cukil atau sablon. Untuk mencoba tekstur yang berubah setiap kali diangkat, pelajari monotipe.",
      ],
      [
        "Lihat meja kerjanya",
        "Di detail kelas terdapat bahan yang disediakan serta urutan latihan. Contoh hasil pada galeri membantu membayangkan skala dan tekstur.",
      ],
      [
        "Sisakan waktu",
        "Periksa durasi penuh dan pilih sesi yang bisa kamu ikuti hingga selesai. Tanyakan kepada pengajar apabila kamu perlu pulang lebih awal.",
      ],
    ],
    href: "/bandingkan-kelas",
    action: "Bandingkan dua kelas",
  },
  {
    slug: "menyiapkan-sketsa",
    title: "Membawa sebuah sketsa",
    intro:
      "Satu bentuk yang jelas lebih mudah diterjemahkan menjadi percobaan pertama.",
    sections: [
      [
        "Pilih satu objek",
        "Mulai dari benda yang dekat, misalnya daun atau piring. Gambar garis luarnya di kertas kecil tanpa mengejar detail halus.",
      ],
      [
        "Bedakan bidang",
        "Coba isi satu bagian dengan warna gelap dan sisakan bagian lain terang. Lihat gambarnya dari jarak satu lengan untuk memeriksa apakah bentuk masih terbaca.",
      ],
      [
        "Bawa alternatif",
        "Bawa sketsa dan satu variasi sederhana. Kamu bisa mendiskusikan keduanya dengan pengajar sebelum menyentuh alat.",
      ],
    ],
    href: "/galeri",
    action: "Lihat contoh karya",
  },
  {
    slug: "merawat-hasil-latihan",
    title: "Membawa pulang cetakan",
    intro: "Jaga permukaan gambar dari gesekan dalam perjalanan pulang.",
    sections: [
      [
        "Sebelum meninggalkan meja",
        "Tanyakan kepada pengajar bagian yang masih basah dan kapan cetakan boleh ditumpuk. Waktu kering mengikuti jenis tinta serta kertas yang digunakan.",
      ],
      [
        "Di perjalanan",
        "Gunakan map yang cukup lebar. Pegang tepi lembar, jauhkan permukaan bergambar dari benda lain, dan pertahankan posisi yang disarankan pengajar.",
      ],
      [
        "Setelah kering",
        "Tuliskan tanggal, teknik dan warna pada lembar catatan. Simpan karya rata dan bandingkan dengan cetakan percobaan ketika menyiapkan latihan berikutnya.",
      ],
    ],
    href: "/kelas",
    action: "Lihat program kelas",
  },
];
export const checklist = [
  ["Pilih satu sesi", "Catat nama program, hari, jam, dan durasinya."],
  [
    "Konfirmasikan tempat",
    "Tunggu konfirmasi studio sebelum datang. Tanyakan alamat lengkap dan cara memasuki ruang kelas.",
  ],
  [
    "Periksa daftar persiapan",
    "Baca alat, bahan dan hal yang boleh dibawa pada halaman detail program.",
  ],
  [
    "Siapkan tempat untuk karya",
    "Jika kelas menghasilkan lembaran, tanyakan ukuran map yang sesuai kepada pengajar.",
  ],
];
export function guidePath(slug: string) {
  return guides.some((g) => g.slug === slug) ? "/panduan/" + slug : "/panduan";
}
