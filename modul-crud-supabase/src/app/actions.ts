// src/app/actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ: Mengambil seluruh catatan diurutkan dari yang terbaru
export async function getNotes() {
  return await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE: Menyimpan catatan baru beserta kategorinya
export async function createNote(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = String(formData.get("category") || "Umum").trim() || "Umum"; // Ambil kategori dari form

  if (!title || !content) return;

  await prisma.note.create({
    data: { title, content, category },
  });

  revalidatePath("/"); // Perbarui tampilan halaman utama
}

// 3. UPDATE: Memperbarui judul dan isi catatan berdasarkan ID
export async function updateNote(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();

  if (!id || !title || !content) return;

  await prisma.note.update({
    where: { id },
    data: { title, content },
  });

  revalidatePath("/"); // Perbarui tampilan halaman utama
}

// 4. DELETE: Menghapus catatan berdasarkan ID
export async function deleteNote(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.note.delete({
    where: { id },
  });

  revalidatePath("/"); // Perbarui tampilan halaman utama
}
