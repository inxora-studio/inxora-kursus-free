import { workshops } from "./workshops";
import { guides } from "./guides";
export const sections = [
  {
    slug: "kelas",
    title: "Program kelas",
    intro: "Lihat teknik, hasil latihan, dan biaya sebelum memilih sesi.",
  },
  {
    slug: "jadwal",
    title: "Jadwal kelas",
    intro:
      "Temukan sesi yang cocok dan tanyakan tanggal terdekat kepada pengajar.",
  },
  {
    slug: "pengajar",
    title: "Pengajar",
    intro: "Kenali pendamping kelas dan cara belajar di meja praktik.",
  },
  {
    slug: "studio",
    title: "Tentang studio",
    intro: "Kenali lingkungan belajar dan cara studio mendampingi peserta.",
  },
  {
    slug: "galeri",
    title: "Galeri karya",
    intro:
      "Lihat detail hasil latihan dan temukan kelas yang mengajarkan tekniknya.",
  },
  {
    slug: "panduan",
    title: "Panduan peserta",
    intro:
      "Bacaan ringkas untuk memilih program, menyiapkan ide, dan membawa pulang hasil latihan.",
  },
  {
    slug: "persiapan",
    title: "Sebelum datang",
    intro:
      "Tandai persiapan yang sudah kamu lakukan sebelum berangkat ke kelas.",
  },
  {
    slug: "pertanyaan",
    title: "Pertanyaan peserta",
    intro:
      "Jawaban untuk hal yang sering perlu dipastikan sebelum mengikuti sesi.",
  },
  {
    slug: "kontak",
    title: "Hubungi studio",
    intro:
      "Pilih sesi untuk menanyakan tempat atau siapkan pertanyaan umum tentang program.",
  },
];
export const paths = [
  "/",
  "/bandingkan-kelas/",
  ...sections.map((s) => "/" + s.slug + "/"),
  ...workshops.map((w) => "/kelas/" + w.id + "/"),
  ...guides.map((g) => "/panduan/" + g.slug + "/"),
];
