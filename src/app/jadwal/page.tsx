import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Jadwal kelas",
  description: "Pilih hari dan sesi untuk menanyakan ketersediaan kelas.",
};
export default function Page() {
  return <StudioPage slug="jadwal" />;
}
