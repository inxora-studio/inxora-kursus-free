import type { Metadata } from "next";
import { StudioPage } from "@/components/sections/studio-pages";
export const metadata: Metadata = {
  title: "Pengajar",
  description: "Kenali pengajar dan pendekatan belajar di studio.",
};
export default function Page() {
  return <StudioPage slug="pengajar" />;
}
