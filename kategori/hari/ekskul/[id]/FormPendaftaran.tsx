"use client";

import { useActionState } from "react";
import {
  ActionState,
  batalEkskulAction,
  daftarEkskulAction,
} from "@/app/actions";

const initialState: ActionState = {};

export default function FormPendaftaran({
  ekskulId,
  isPenuh,
}: {
  ekskulId: number;
  isPenuh: boolean;
}) {
  const [stateDaftar, actionDaftar, pendingDaftar] = useActionState(
    daftarEkskulAction,
    initialState
  );
  const [stateBatal, actionBatal, pendingBatal] = useActionState(
    batalEkskulAction,
    initialState
  );

  return (
    <div className="grid gap-6 md:grid-cols-2 mt-6">
      {/* Form Daftar */}
      <div className="border rounded-lg p-4">
        <h3 className="font-semibold text-lg mb-3">Daftar Ekskul Ini</h3>

        {stateDaftar.error && (
          <p className="mb-3 p-2 text-sm bg-red-100 text-red-700 rounded">
            {stateDaftar.error}
          </p>
        )}
        {stateDaftar.sukses && (
          <p className="mb-3 p-2 text-sm bg-green-100 text-green-700 rounded">
            {stateDaftar.sukses}
          </p>
        )}

        <form action={actionDaftar} className="space-y-3">
          <input type="hidden" name="ekskulId" value={ekskulId} />
          <div>
            <label className="block text-sm mb-1">Nama Lengkap</label>
            <input
              type="text"
              name="nama"
              required
              placeholder="Contoh: Rudi"
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Kelas</label>
            <input
              type="text"
              name="kelas"
              required
              placeholder="Contoh: XI RPL 1"
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={pendingDaftar || isPenuh}
            className="w-full bg-blue-600 text-white py-2 rounded text-sm hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isPenuh
              ? "Kuota Penuh"
              : pendingDaftar
                ? "Memproses..."
                : "Daftar Sekarang"}
          </button>
        </form>
      </div>

      {/* Form Batalkan Pendaftaran */}
      <div className="border rounded-lg p-4">
        <h3 className="font-semibold text-lg mb-3">Batalkan Pendaftaran</h3>

        {stateBatal.error && (
          <p className="mb-3 p-2 text-sm bg-red-100 text-red-700 rounded">
            {stateBatal.error}
          </p>
        )}
        {stateBatal.sukses && (
          <p className="mb-3 p-2 text-sm bg-green-100 text-green-700 rounded">
            {stateBatal.sukses}
          </p>
        )}

        <form action={actionBatal} className="space-y-3">
          <input type="hidden" name="ekskulId" value={ekskulId} />
          <div>
            <label className="block text-sm mb-1">Nama Terdaftar</label>
            <input
              type="text"
              name="nama"
              required
              placeholder="Masukkan nama yang didaftarkan"
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Kelas Terdaftar</label>
            <input
              type="text"
              name="kelas"
              required
              placeholder="Masukkan kelas yang didaftarkan"
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={pendingBatal}
            className="w-full bg-red-600 text-white py-2 rounded text-sm hover:bg-red-700 disabled:bg-gray-400"
          >
            {pendingBatal ? "Membatalkan..." : "Batalkan Pendaftaran Saya"}
          </button>
        </form>
      </div>
    </div>
  );
}