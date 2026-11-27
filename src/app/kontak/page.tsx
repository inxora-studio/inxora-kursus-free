import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Hubungi studio",
  description: "Tanyakan program atau kunjungan kepada pengajar.",
};
export default function Page() {
  return <StudioPage slug="kontak" />;
}
