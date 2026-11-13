import Link from "next/link";
import { ambilSemuaEkskul } from "@/data/ambil";
import {
  DAFTAR_HARI,
  DAFTAR_KATEGORI,
  JAM_SESI,
  pendaftar,
} from "@/data/ekskul";

type Props = {
  searchParams: Promise<{ kategori?: string; hari?: string }>;
};

export default async function HomePage({ searchParams }: Props) {
  const { kategori = "", hari = "" } = await searchParams;
  const semuaEkskul = await ambilSemuaEkskul();

  const ekskulTersaring = semuaEkskul.filter((item) => {
    const cocokKategori = kategori ? item.kategori === kategori : true;
    const cocokHari = hari ? item.hari === hari : true;
    return cocokKategori && cocokHari;
  });

  return (
    <main className="max-w-4xl mx-auto p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">EkskulKu</h1>
        <p className="text-gray-600">
          Daftar ekstrakurikuler sekolah dan pendaftaran online
        </p>
      </header>

      {/* Form Filter */}
      <form method="GET" className="flex flex-wrap gap-3 mb-6 p-4 border rounded-lg bg-gray-50">
        <select
          name="kategori"
          defaultValue={kategori}
          className="border rounded px-3 py-2 bg-white"
        >
          <option value="">Semua Kategori</option>
          {DAFTAR_KATEGORI.map((kat) => (
            <option key={kat} value={kat}>
              {kat}
            </option>
          ))}
        </select>

        <select
          name="hari"
          defaultValue={hari}
          className="border rounded px-3 py-2 bg-white"
        >
          <option value="">Semua Hari</option>
          {DAFTAR_HARI.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Saring
        </button>

        {(kategori || hari) && (
          <Link
            href="/"
            className="px-4 py-2 border rounded bg-white hover:bg-gray-100"
          >
            Reset
          </Link>
        )}
      </form>

      {/* Daftar Ekskul */}
      {ekskulTersaring.length === 0 ? (
        <p className="text-gray-500">Tidak ada ekskul yang sesuai filter.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {ekskulTersaring.map((item) => {
            const jumlahAnggota = pendaftar.filter(
              (p) => p.ekskulId === item.id
            ).length;
            const sisaKuota = item.kuota - jumlahAnggota;

            return (
              <div
                key={item.id}
                className="border rounded-lg p-4 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-semibold">{item.nama}</h2>
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
                      {item.kategori}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Jadwal: {item.hari}, Sesi {item.sesi} ({JAM_SESI[item.sesi]})
                  </p>
                  <p className="text-sm text-gray-600">
                    Pembina: {item.pembina}
                  </p>
                  <p className="text-sm mt-2 font-medium">
                    Kuota: {jumlahAnggota} / {item.kuota}{" "}
                    <span className={sisaKuota <= 0 ? "text-red-600" : "text-green-600"}>
                      ({sisaKuota <= 0 ? "Penuh" : `Sisa ${sisaKuota}`})
                    </span>
                  </p>
                </div>

                <Link
                  href={`/ekskul/${item.id}`}
                  className="mt-4 inline-block text-center bg-gray-900 text-white py-2 px-4 rounded hover:bg-gray-800 text-sm"
                >
                  Lihat Detail & Anggota
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}