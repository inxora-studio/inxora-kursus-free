import Link from "next/link";

export default function NotFound() {
  return (
    <main id="utama" className="frame inner-page prose">
      <h1>Halaman tidak ditemukan</h1>
      <Link href="/">Kembali ke beranda</Link>
    </main>
  );
}
