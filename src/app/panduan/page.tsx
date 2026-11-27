import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Panduan peserta",
  description:
    "Pelajari pilihan kelas, persiapan sketsa dan cara membawa karya.",
};
export default function Page() {
  return <StudioPage slug="panduan" />;
}
