import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Program kelas",
  description: "Pilih program melalui teknik, hasil latihan, durasi dan harga.",
};
export default function Page() {
  return <StudioPage slug="kelas" />;
}
