import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Sebelum datang",
  description: "Tandai daftar persiapan sebelum berangkat ke studio.",
};
export default function Page() {
  return <StudioPage slug="persiapan" />;
}
