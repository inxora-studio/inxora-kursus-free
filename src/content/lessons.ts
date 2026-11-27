export type LessonNotes = {
  tools: string[];
  outline: { title: string; activity: string }[];
  bring: string;
};

export const lessonNotes: Record<string, LessonNotes> = {
  cukil: {
    tools: ["Lembar lino", "Rol dan tinta cetak", "Kertas kartu"],
    outline: [
      {
        title: "Gambar dalam dua bidang",
        activity:
          "Pilih satu objek sederhana. Susun dulu bagian yang akan dibiarkan putih dan bagian yang akan menerima tinta.",
      },
      {
        title: "Buat cetakan percobaan",
        activity:
          "Sesudah pengajar memperagakan alat, kerjakan bidang kecil. Coba pindahkan gambar ke kertas sisa untuk membaca arah garis.",
      },
      {
        title: "Cetak sepasang kartu",
        activity:
          "Perbaiki bentuk yang belum terbaca. Tarik dua cetakan akhir dengan ketebalan tinta yang bisa kamu bandingkan.",
      },
    ],
    bring:
      "Bawa sketsa sederhana bila sudah ada. Studio menyediakan contoh bentuk untuk peserta yang ingin memulai di meja kelas.",
  },
  sablon: {
    tools: ["Bingkai saring", "Stensil kertas", "Rakel dan dua tinta"],
    outline: [
      {
        title: "Pecah gambar menjadi dua warna",
        activity:
          "Susun motif menjadi dua lembar stensil. Tandai bagian yang akan menghasilkan warna ketiga saat tinta bertemu.",
      },
      {
        title: "Uji tarikan pertama",
        activity:
          "Coba posisi kertas dan tekanan rakel pada lembar latihan. Amati bagian yang belum tertutup warna.",
      },
      {
        title: "Tumpuk lapisan kedua",
        activity:
          "Gunakan tanda registrasi untuk menyamakan posisi. Angkat bingkai dan bandingkan pergeseran pada beberapa lembar.",
      },
    ],
    bring:
      "Baju yang boleh terkena tinta cukup untuk sesi ini. Kertas, dua warna tinta dan perlengkapan cetak tersedia di meja.",
  },
  monotipe: {
    tools: ["Pelat cetak halus", "Tinta dan kuas", "Kertas A4"],
    outline: [
      {
        title: "Bangun tekstur di pelat",
        activity:
          "Mulai dengan sapuan tipis. Tambahkan garis melalui bagian tinta yang diangkat dengan kain atau ujung kuas.",
      },
      {
        title: "Pindahkan gambar",
        activity:
          "Letakkan kertas di atas pelat dan beri tekanan merata sesuai demonstrasi pengajar. Buka satu sudut untuk melihat perpindahan warna.",
      },
      {
        title: "Baca jejak yang tersisa",
        activity:
          "Bandingkan hasil cetak dengan sisa warna di pelat. Catat bagian yang ingin dipertahankan untuk percobaan berikutnya.",
      },
    ],
    bring:
      "Bawa ide tekstur atau bentuk bila ingin. Sesi ini juga bisa dimulai langsung dari percobaan warna di atas pelat.",
  },
};
