import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ambilEkskul } from "@/data/ambil";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const detail = await ambilEkskul(Number(id));
  return {
    title: detail ? detail.nama : "Ekskul tidak ditemukan",
  };
}

export default async function KategoriEkskulPage({ params }: Props) {
  const { id } = await params;
  redirect(`/ekskul/${id}`);
}
