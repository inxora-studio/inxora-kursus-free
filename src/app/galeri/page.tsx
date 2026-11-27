import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Galeri karya",
  description: "Lihat contoh hasil latihan dan temukan kelas yang terkait.",
};
export default function Page() {
  return <StudioPage slug="galeri" />;
}
