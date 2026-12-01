import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ambilAnggota, ambilEkskul } from "@/data/ambil";
import { JAM_SESI } from "@/data/ekskul";
import FormPendaftaran from "./FormPendaftaran";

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

export default async function DetailEkskulPage({ params }: Props) {
  const { id } = await params;
  const ekskulId = Number(id);

  if (!Number.isInteger(ekskulId)) {
    notFound();
  }

  const [detailEkskul, daftarAnggota] = await Promise.all([
    ambilEkskul(ekskulId),
    ambilAnggota(ekskulId),
  ]);

  if (!detailEkskul) {
    notFound();
  }

  const sisaKuota = detailEkskul.kuota - daftarAnggota.length;

  return (
    <main className="max-w-3xl mx-auto p-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        &larr; Kembali ke Daftar Ekskul
      </Link>

      <div className="mt-4 border rounded-lg p-5 bg-gray-50">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold">{detailEkskul.nama}</h1>
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
            {detailEkskul.kategori}
          </span>
        </div>
        <p className="text-sm text-gray-700">
          Jadwal: {detailEkskul.hari}, Sesi {detailEkskul.sesi} (
          {JAM_SESI[detailEkskul.sesi]})
        </p>
        <p className="text-sm text-gray-700">Pembina: {detailEkskul.pembina}</p>
        <p className="text-sm font-medium mt-2">
          Terisi: {daftarAnggota.length} / {detailEkskul.kuota} anggota (Sisa:{" "}
          {Math.max(0, sisaKuota)})
        </p>
      </div>

      <FormPendaftaran ekskulId={detailEkskul.id} isPenuh={sisaKuota <= 0} />

      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">
          Daftar Anggota ({daftarAnggota.length})
        </h2>

        {daftarAnggota.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada anggota terdaftar.</p>
        ) : (
          <table className="w-full border-collapse border text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border p-2 w-16">No.</th>
                <th className="border p-2">Nama</th>
                <th className="border p-2">Kelas</th>
              </tr>
            </thead>
            <tbody>
              {daftarAnggota.map((anggota) => (
                <tr key={anggota.nomor}>
                  <td className="border p-2">{anggota.nomor}</td>
                  <td className="border p-2">{anggota.nama}</td>
                  <td className="border p-2">{anggota.kelas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
