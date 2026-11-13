"use server";

import { revalidatePath } from "next/cache";
import { ekskul, pendaftar, tambahPendaftar } from "@/data/ekskul";

export type ActionState = {
  error?: string;
  sukses?: string;
};

export async function daftarEkskulAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const ekskulId = Number(formData.get("ekskulId"));
  const nama = String(formData.get("nama") || "").trim();
  const kelas = String(formData.get("kelas") || "").trim();

  if (!nama || !kelas) {
    return { error: "Nama dan kelas wajib diisi." };
  }

  const targetEkskul = ekskul.find((e) => e.id === ekskulId);
  if (!targetEkskul) {
    return { error: "Ekskul tidak ditemukan." };
  }

  // 1. Cek apakah kuota sudah penuh
  const pendaftarEkskulIni = pendaftar.filter((p) => p.ekskulId === ekskulId);
  if (pendaftarEkskulIni.length >= targetEkskul.kuota) {
    return { error: "Pendaftaran ditolak: Kuota ekskul sudah penuh." };
  }

  // Helper untuk mencocokkan identitas murid (nama + kelas)
  const isMuridSama = (pNama: string, pKelas: string) =>
    pNama.trim().toLowerCase() === nama.toLowerCase() &&
    pKelas.trim().toLowerCase() === kelas.toLowerCase();

  // 2. Cek apakah murid sudah terdaftar di ekskul ini
  const sudahTerdaftar = pendaftarEkskulIni.some((p) =>
    isMuridSama(p.nama, p.kelas)
  );
  if (sudahTerdaftar) {
    return { error: "Pendaftaran ditolak: Kamu sudah terdaftar di ekskul ini." };
  }

  // 3. Cek apakah jadwal (hari + sesi) bentrok dengan ekskul lain yang sudah diikuti
  const ekskulDiikutiIds = pendaftar
    .filter((p) => isMuridSama(p.nama, p.kelas))
    .map((p) => p.ekskulId);

  const ekskulBentrok = ekskul.find(
    (e) =>
      ekskulDiikutiIds.includes(e.id) &&
      e.hari === targetEkskul.hari &&
      e.sesi === targetEkskul.sesi
  );

  if (ekskulBentrok) {
    return {
      error: `Pendaftaran ditolak: Jadwal bentrok dengan ekskul ${ekskulBentrok.nama} (${ekskulBentrok.hari} Sesi ${ekskulBentrok.sesi}).`,
    };
  }

  // Lolos semua validasi -> simpan data
  tambahPendaftar({ ekskulId, nama, kelas });

  revalidatePath("/");
  revalidatePath(`/ekskul/${ekskulId}`);

  return { sukses: `Berhasil mendaftar ke ekskul ${targetEkskul.nama}!` };
}

export async function batalEkskulAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const ekskulId = Number(formData.get("ekskulId"));
  const nama = String(formData.get("nama") || "").trim();
  const kelas = String(formData.get("kelas") || "").trim();

  if (!nama || !kelas) {
    return { error: "Masukkan nama dan kelas untuk membatalkan pendaftaran." };
  }

  const index = pendaftar.findIndex(
    (p) =>
      p.ekskulId === ekskulId &&
      p.nama.trim().toLowerCase() === nama.toLowerCase() &&
      p.kelas.trim().toLowerCase() === kelas.toLowerCase()
  );

  if (index === -1) {
    return {
      error: "Pembatalan gagal: Data pendaftaran atas nama dan kelas tersebut tidak ditemukan.",
    };
  }

  pendaftar.splice(index, 1);

  revalidatePath("/");
  revalidatePath(`/ekskul/${ekskulId}`);

  return { sukses: "Pendaftaran berhasil dibatalkan." };
}