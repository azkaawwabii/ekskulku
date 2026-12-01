import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Daftar Ekskul",
};

export default function EkskulPage() {
  redirect("/");
}
