export type WorkshopStudy = {
  fit: string;
  closeLook: string;
  experiment: [string, string];
  critique: [string, string];
  takeHome: string;
};
export const studies: Record<string, WorkshopStudy> = {
  cukil: {
    fit: "Untuk yang senang menggambar dengan garis dan ingin memakai satu pola beberapa kali.",
    closeLook:
      "Ikuti satu garis putih dari pangkal daun ke ujungnya. Garis itu muncul dari bagian pelat yang diangkat, sementara bagian tinggi menerima tinta.",
    experiment: [
      "Dua ketebalan garis",
      "Gambar satu daun dua kali. Sisakan garis lebar pada gambar pertama dan garis lebih rapat pada gambar kedua. Perkirakan bagian yang akan menjadi putih setelah dicetak.",
    ],
    critique: [
      "Apakah motif terbaca ketika diperkecil?",
      "Lihat kedua kartu dari jarak satu lengan. Cari dua garis yang menyatu dan tandai tempat yang ingin kamu buka pada uji berikutnya.",
    ],
    takeHome:
      "Letakkan dua kartu berdampingan setelah kering. Tuliskan apa yang berubah pada ketebalan tinta masing-masing.",
  },
  sablon: {
    fit: "Untuk yang menyukai bidang tegas, warna langsung, dan susunan motif berulang.",
    closeLook:
      "Cari tepi pertemuan dua bidang. Di bagian yang bertumpuk, warna kedua mengubah bentuk pertama. Sedikit pergeseran bisa terlihat jelas di batas itu.",
    experiment: [
      "Satu bentuk, dua lapisan",
      "Gambar dua bidang yang saling menutup di kertas tipis. Geser lembar atas sedikit untuk menemukan susunan yang masih terbaca.",
    ],
    critique: [
      "Di mana warna ketiga paling terlihat?",
      "Tandai satu pertemuan dua bidang. Bandingkan sisi kiri dan kanan motif untuk melihat perubahan posisi stensil.",
    ],
    takeHome:
      "Simpan sketsa lapisan bersama poster yang sudah kering. Catat tinta mana yang lebih dulu dicetak.",
  },
  monotipe: {
    fit: "Untuk yang ingin bereksperimen dengan sapuan, tekstur, dan hasil tunggal.",
    closeLook:
      "Lihat tepi daun di antara bagian gelap dan terang. Bekas sapuan dan tinta yang terangkat membentuk tekstur yang berubah dari satu tarikan ke tarikan berikutnya.",
    experiment: [
      "Kumpulkan dua tekstur",
      "Temukan permukaan halus dan kasar di sekitar rumah. Buat sketsa kecil dari perbedaan jejaknya untuk dibahas di meja kelas.",
    ],
    critique: [
      "Bagian mana yang menyimpan jejak paling jelas?",
      "Bandingkan satu area pekat dengan satu area tipis. Catat jenis sapuan yang ingin kamu pertahankan sebelum membuat pelat berikutnya.",
    ],
    takeHome:
      "Simpan karya rata setelah kering. Satu foto pelat atau catatan arah sapuan bisa membantu mengingat percobaannya.",
  },
};
type GuideSheet = {
  stage: string;
  courseId: string;
  materials: string[];
  exercise: [string, string];
  sample: [string, string];
  check: string[];
};
export const guideSheets: Record<string, GuideSheet> = {
  "memilih-kelas": {
    stage: "Sebelum memilih",
    courseId: "cukil",
    materials: ["Daftar program", "Jadwal pribadi"],
    exercise: [
      "Buat daftar pendek",
      "Tulis hasil yang paling ingin kamu bawa pulang. Tandai dua program yang sesuai, lalu bandingkan biaya dan jadwal di kolom terpisah.",
    ],
    sample: [
      "Contoh pilihan",
      "Saya ingin membuat motif yang bisa diulang pada kartu. Saya memilih dua kelas untuk dibandingkan, lalu membaca hasil latihan masing-masing.",
    ],
    check: [
      "Saya tahu hasil yang ingin dibuat.",
      "Saya punya waktu sampai akhir sesi.",
      "Saya sudah menemukan kelas dan hari untuk ditanyakan.",
    ],
  },
  "menyiapkan-sketsa": {
    stage: "Sebelum sesi",
    courseId: "sablon",
    materials: ["Kertas kecil", "Pensil", "Satu objek"],
    exercise: [
      "Gambar dalam dua bidang",
      "Buat tiga sketsa seukuran telapak tangan dari objek yang sama. Sisakan bidang terang pada tiap versi dan pilih satu yang siluetnya paling mudah dibaca.",
    ],
    sample: [
      "Contoh catatan sketsa",
      "Pada sketsa kedua, pegangan cangkir terlalu tipis. Saya ingin mencoba versi dengan pegangan yang lebih lebar sebelum membuat stensil.",
    ],
    check: [
      "Bentuk utama masih terlihat dari jauh.",
      "Saya membawa setidaknya satu alternatif.",
      "Saya punya satu pertanyaan tentang bentuk atau warna.",
    ],
  },
  "merawat-hasil-latihan": {
    stage: "Selepas kelas",
    courseId: "monotipe",
    materials: ["Map datar", "Label atau lembar catatan"],
    exercise: [
      "Buat label kecil",
      "Setelah pengajar memastikan karya siap dikemas, tulis nama latihan, teknik, dan tanggal pada label terpisah. Tempatkan label bersama mapnya.",
    ],
    sample: [
      "Contoh catatan karya",
      "Monotipe daun. Area dekat pangkal lebih pekat dari ujung. Untuk percobaan berikutnya saya ingin membandingkan dua sapuan tinta.",
    ],
    check: [
      "Kondisi permukaan sudah dikonfirmasi.",
      "Map cukup luas untuk hasil latihan.",
      "Catatan dan uji cetak tersimpan bersama.",
    ],
  },
};
export const studioBook = {
  glossary: [
    [
      "Pelat",
      "Permukaan tempat gambar atau tinta disiapkan sebelum dipindahkan ke kertas.",
    ],
    [
      "Stensil",
      "Pola yang menutup sebagian area agar tinta hanya lewat pada bentuk yang dipilih.",
    ],
    [
      "Registrasi",
      "Tanda bantu untuk menyelaraskan dua lapisan atau lebih di posisi yang sama.",
    ],
  ],
  stations: [
    [
      "Meja sketsa",
      "Pilih satu objek, pecah menjadi bentuk besar, lalu tentukan bagian terang dan gelap.",
    ],
    [
      "Meja percobaan",
      "Cek tekanan, posisi, atau jumlah tinta di bahan sisa. Simpan satu contoh untuk pembanding.",
    ],
    [
      "Tempat menata karya",
      "Jajarkan lembar hasilnya, baca perbedaan, lalu tanyakan cara membawa pulang.",
    ],
  ],
  arrival: [
    [
      "Sebelum berangkat",
      "Pastikan pengajar sudah menyebut tanggal, jam, alamat lengkap, dan tempat bertemu.",
    ],
    [
      "Saat tiba",
      "Sampaikan nama program dan sesi yang sudah dikonfirmasi. Beri tahu pengajar bila membawa sketsa atau pendamping.",
    ],
    [
      "Sebelum pulang",
      "Cek kondisi karya bersama pengajar serta pastikan alat dan bahan bersama kembali ke tempatnya.",
    ],
  ],
  contactTopics: [
    [
      "Datang berkelompok",
      "Kami ingin mengikuti kelas bersama. Bagaimana cara memeriksa tempat untuk beberapa peserta pada sesi yang sama?",
    ],
    [
      "Akses ruang",
      "Bagaimana akses dari pintu masuk ke meja praktik dan apa yang perlu saya siapkan sebelum datang?",
    ],
    [
      "Membawa bahan",
      "Saya ingin membawa bahan atau sketsa sendiri. Bagaimana memeriksa kecocokannya dengan latihan kelas?",
    ],
  ],
  confirmations: [
    [
      "Tanggal dan jam",
      "Hari yang tertera di jadwal adalah pola mingguan. Minta tanggal lengkap untuk kunjungan yang dipilih.",
    ],
    [
      "Jumlah peserta",
      "Sebutkan jumlah orang yang akan ikut agar studio dapat memeriksa tempat dalam satu sesi.",
    ],
    [
      "Titik bertemu",
      "Minta alamat dan petunjuk masuk setelah sesi disepakati.",
    ],
  ],
  supplies: [
    [
      "Sudah disiapkan studio",
      "Alat utama dan bahan latihan tercantum pada silabus masing-masing program.",
    ],
    [
      "Boleh dibawa sendiri",
      "Sketsa ringan, catatan ide, dan map sesuai ukuran karya. Tanyakan dulu bila membawa bahan khusus.",
    ],
  ],
};
