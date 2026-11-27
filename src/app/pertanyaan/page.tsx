import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Pertanyaan peserta",
  description:
    "Temukan jawaban tentang pengalaman awal, bahan, sesi dan kunjungan kelompok.",
};
export default function Page() {
  return <StudioPage slug="pertanyaan" />;
}
