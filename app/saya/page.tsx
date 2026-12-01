import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ekskul Saya",
};

export default function EkskulSayaPage() {
  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold">Ekskul Saya</h1>
      <p className="mt-2 text-gray-600">
        Fitur ini belum dapat menampilkan pendaftaran per siswa karena aplikasi
        belum memiliki login atau identitas akun.
      </p>
      <Link
        href="/"
        className="mt-4 inline-block text-blue-600 hover:underline"
      >
        Lihat daftar ekskul
      </Link>
    </main>
  );
}
