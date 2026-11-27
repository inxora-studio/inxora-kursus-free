import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Tentang studio",
  description: "Lihat suasana, pendekatan belajar dan lokasi studio.",
};
export default function Page() {
  return <StudioPage slug="studio" />;
}
