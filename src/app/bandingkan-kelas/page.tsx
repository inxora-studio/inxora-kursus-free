import type { Metadata } from "next";
import Link from "next/link";
import { CourseComparison } from "@/features/course-comparison";
import { Fold, Steps } from "@/components/sections/fieldbook";
export const metadata: Metadata = {
  title: "Bandingkan kelas",
  description:
    "Bandingkan dua kelas dari teknik, hasil latihan, durasi, biaya, dan pilihan sesi.",
};
export default function ComparePage() {
  return (
    <main id="utama" className="frame inner-page fieldbook">
      <nav className="crumb" aria-label="Jejak halaman">
        <Link href="/">Beranda</Link> / <Link href="/kelas">Kelas</Link>
      </nav>
      <header className="book-mast">
        <h1>Bandingkan kelas.</h1>
        <p>
          Pilih dua teknik untuk melihat perbedaan hasil, bahan, jadwal, dan
          cara kamu bekerja di meja.
        </p>
      </header>
      <CourseComparison />
      <Fold title="Cara menentukan pilihan" motion="register">
        <Steps
          items={[
            [
              "Lihat hasilnya",
              "Tentukan bentuk karya yang paling ingin kamu pelajari.",
            ],
            [
              "Bayangkan latihannya",
              "Periksa alat dan contoh hasilnya untuk memahami bagaimana teknik itu dikerjakan.",
            ],
            [
              "Cocokkan agendamu",
              "Baca durasi dan hari, lalu tanyakan tanggal kelas melalui halaman sesi.",
            ],
          ]}
        />
      </Fold>
    </main>
  );
}
